// ===== Express 服务器 =====
// 职责：1) 托管 public/ 下的静态前端文件  2) 提供 REST API
// 启动：node server.js  （或 npm start）

const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'tcm-doctor-2026';

// ===== 中间件 =====
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ===== 管理员令牌存储（内存，24h 有效期）=====
const tokens = new Map();
const TOKEN_TTL = 24 * 60 * 60 * 1000;

function createToken() {
  const token = crypto.randomUUID();
  tokens.set(token, { createdAt: Date.now() });
  return token;
}

function validateToken(token) {
  const data = tokens.get(token);
  if (!data) return false;
  if (Date.now() - data.createdAt > TOKEN_TTL) {
    tokens.delete(token);
    return false;
  }
  return true;
}

// 每小时清理过期令牌
setInterval(() => {
  const now = Date.now();
  for (const [t, d] of tokens) {
    if (now - d.createdAt > TOKEN_TTL) tokens.delete(t);
  }
}, 3600000);

// ===== 鉴权中间件 =====
function requireAdmin(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: '未授权' });
  }
  const token = auth.slice(7);
  if (!validateToken(token)) {
    return res.status(401).json({ error: '令牌无效或已过期' });
  }
  next();
}

// ===== API 路由 =====

// 管理员登录
app.post('/api/admin/login', (req, res) => {
  const { key } = req.body;
  if (!key || key !== ADMIN_KEY) {
    return res.status(401).json({ error: '密钥错误' });
  }
  const token = createToken();
  res.json({ token, expiresIn: TOKEN_TTL });
});

// 提交问诊问卷（公开接口，患者端使用）
app.post('/api/submissions', (req, res) => {
  try {
    const record = {
      id: crypto.randomUUID(),
      volume: req.body.volume,
      volumeTitle: req.body.volumeTitle,
      patient: req.body.patient,
      answers: req.body.answers,
      doctorNotes: req.body.doctorNotes,
      submittedAt: req.body.submittedAt || new Date().toISOString()
    };
    db.insert(record);
    console.log(`[API] 新提交: ${record.volume} - ${record.patient?.name || '未知'}`);
    res.json(record);
  } catch (e) {
    console.error('[API] 提交失败:', e);
    res.status(500).json({ error: '提交失败: ' + e.message });
  }
});

// 获取所有提交（仅管理员）
app.get('/api/submissions', requireAdmin, (req, res) => {
  try {
    res.json(db.findAll());
  } catch (e) {
    console.error('[API] 查询失败:', e);
    res.status(500).json({ error: '查询失败' });
  }
});

// 获取单条提交详情（仅管理员）
app.get('/api/submissions/:id', requireAdmin, (req, res) => {
  const record = db.findById(req.params.id);
  if (!record) return res.status(404).json({ error: '未找到记录' });
  res.json(record);
});

// 删除单条提交（仅管理员）
app.delete('/api/submissions/:id', requireAdmin, (req, res) => {
  try {
    db.remove(req.params.id);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: '删除失败' });
  }
});

// 清空所有提交（仅管理员）
app.delete('/api/submissions', requireAdmin, (req, res) => {
  try {
    db.clearAll();
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: '清空失败' });
  }
});

// ===== 启动（等待数据库初始化完成）=====
async function start() {
  await db.init();
  app.listen(PORT, () => {
    const dbPath = process.env.DB_PATH || path.join(__dirname, 'data', 'tcm.db');
    console.log(`中医问诊系统已启动: http://localhost:${PORT}`);
    console.log(`数据库: ${dbPath}`);
    console.log(`管理员密钥: ${ADMIN_KEY === 'tcm-doctor-2026' ? '(默认)' : '(已自定义)'} ${ADMIN_KEY}`);
  });
}

start();
