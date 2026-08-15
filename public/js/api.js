// ===== API 数据存储封装 =====
// 替代原 cloudbase.js，通过 REST API 操作后端 SQLite 数据库
// 保持 TCM_DB 接口不变，前端页面无需感知后端变化

(function () {
  'use strict';

  const BASE = (window.API_CONFIG?.baseUrl || '') + '/api';
  const TOKEN_KEY = window.API_CONFIG?.adminTokenKey || 'tcm_admin_token';

  // ===== 令牌管理 =====
  function getToken() {
    return localStorage.getItem(TOKEN_KEY) || '';
  }

  function setToken(token) {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  }

  function authHeaders() {
    const token = getToken();
    return token ? { 'Authorization': 'Bearer ' + token } : {};
  }

  // ===== 统一响应处理 =====
  async function handleResponse(res) {
    if (res.status === 401) {
      setToken(null);
      const err = new Error('AUTH_EXPIRED');
      err.code = 'AUTH_EXPIRED';
      throw err;
    }
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || '请求失败 (' + res.status + ')');
    }
    return res.json();
  }

  // ===== 提交答案（患者端，无需鉴权）=====
  async function submit(data) {
    const record = {
      ...data,
      submittedAt: new Date().toISOString()
    };
    const res = await fetch(BASE + '/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record)
    });
    const result = await handleResponse(res);
    console.log('[API] 提交成功:', result.id);
    return result;
  }

  // ===== 获取所有提交（管理员）=====
  async function listAll() {
    const res = await fetch(BASE + '/submissions', {
      headers: authHeaders()
    });
    return await handleResponse(res);
  }

  // ===== 删除单条提交（管理员）=====
  async function remove(id) {
    const res = await fetch(BASE + '/submissions/' + encodeURIComponent(id), {
      method: 'DELETE',
      headers: authHeaders()
    });
    await handleResponse(res);
    return true;
  }

  // ===== 清空所有提交（管理员）=====
  async function clearAll() {
    const res = await fetch(BASE + '/submissions', {
      method: 'DELETE',
      headers: authHeaders()
    });
    await handleResponse(res);
    return true;
  }

  // ===== 管理员登录 =====
  async function login(key) {
    const res = await fetch(BASE + '/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key })
    });
    const data = await handleResponse(res);
    setToken(data.token);
    return data;
  }

  // ===== 管理员登出 =====
  function logout() {
    setToken(null);
  }

  function isLoggedIn() {
    return !!getToken();
  }

  // ===== 暴露到全局（接口与原 cloudbase.js 一致）=====
  window.TCM_DB = {
    submit,
    listAll,
    remove,
    clearAll,
    login,
    logout,
    isLoggedIn
  };
})();
