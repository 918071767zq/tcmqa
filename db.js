// ===== SQLite 数据库层（sql.js 纯 WASM 实现）=====
// 不依赖原生编译，跨平台兼容
// 需要先调用 init() 初始化，之后 CRUD 操作为同步

const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data', 'tcm.db');

let SQL = null;
let db = null;

// ===== 初始化（异步）=====
async function init() {
  if (db) return;

  SQL = await initSqlJs();

  // 确保数据目录存在
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  // 加载已有数据库或创建新的
  if (fs.existsSync(DB_PATH)) {
    db = new SQL.Database(fs.readFileSync(DB_PATH));
  } else {
    db = new SQL.Database();
  }

  // 建表
  db.run(`
    CREATE TABLE IF NOT EXISTS submissions (
      id           TEXT PRIMARY KEY,
      volume       TEXT,
      volumeTitle  TEXT,
      patient      TEXT,
      answers      TEXT,
      doctorNotes  TEXT,
      submittedAt  TEXT
    )
  `);

  console.log('[DB] SQLite 已初始化:', DB_PATH);
}

// 持久化到磁盘（写操作后调用）
function persist() {
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

// ===== CRUD 接口 =====

function insert(record) {
  db.run(
    `INSERT INTO submissions (id, volume, volumeTitle, patient, answers, doctorNotes, submittedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      record.id,
      record.volume || '',
      record.volumeTitle || '',
      JSON.stringify(record.patient || {}),
      JSON.stringify(record.answers || []),
      JSON.stringify(record.doctorNotes || {}),
      record.submittedAt || new Date().toISOString()
    ]
  );
  persist();
  return record;
}

function findAll() {
  const stmt = db.prepare('SELECT * FROM submissions ORDER BY submittedAt DESC LIMIT 500');
  const results = [];
  while (stmt.step()) {
    results.push(deserialize(stmt.getAsObject()));
  }
  stmt.free();
  return results;
}

function findById(id) {
  const stmt = db.prepare('SELECT * FROM submissions WHERE id = ?');
  stmt.bind([id]);
  let row = null;
  if (stmt.step()) {
    row = deserialize(stmt.getAsObject());
  }
  stmt.free();
  return row;
}

function remove(id) {
  db.run('DELETE FROM submissions WHERE id = ?', [id]);
  persist();
}

function clearAll() {
  db.run('DELETE FROM submissions');
  persist();
}

// 行数据 → 前端对象
function deserialize(row) {
  return {
    id: row.id,
    volume: row.volume,
    volumeTitle: row.volumeTitle,
    patient: JSON.parse(row.patient || '{}'),
    answers: JSON.parse(row.answers || '[]'),
    doctorNotes: JSON.parse(row.doctorNotes || '{}'),
    submittedAt: row.submittedAt
  };
}

module.exports = { init, insert, findAll, findById, remove, clearAll };
