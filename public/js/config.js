// ===== API 配置 =====
// baseUrl 为空时使用同源（生产环境：前端和 API 在同一服务器）
// 本地分离开发时填后端地址，例如 'http://localhost:3000'
const API_CONFIG = {
  baseUrl: '',
  adminTokenKey: 'tcm_admin_token'
};

if (typeof window !== 'undefined') {
  window.API_CONFIG = API_CONFIG;
  // 标记为云端模式（供 index.html 显示存储状态）
  window.USE_CLOUD = true;
}
