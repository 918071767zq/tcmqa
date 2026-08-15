// ===== 公共工具函数 =====

(function () {
  'use strict';

  // 格式化时间
  function formatTime(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    } catch { return iso; }
  }

  // 转义HTML
  function esc(str) {
    if (str == null) return '';
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  // 通过URL参数找卷
  function getVolumeFromUrl() {
    const params = new URLSearchParams(location.search);
    return params.get('volume') || '卷一';
  }

  // 通过ID找卷数据
  function findVolume(volumeId) {
    const data = window.QUESTIONS_DATA;
    if (!data) return null;
    return data.volumes.find(v => v.id === volumeId);
  }

  // 下载JSON
  function downloadJSON(data, filename) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // CSV 字段转义
  function csvEscape(val) {
    if (val == null) return '';
    const s = String(val);
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  // 暴露
  window.TCM_UTIL = {
    formatTime,
    esc,
    getVolumeFromUrl,
    findVolume,
    downloadJSON,
    csvEscape
  };
})();