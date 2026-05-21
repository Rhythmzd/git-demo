document.addEventListener('DOMContentLoaded', () => {
  console.log('基础程序已启动');
  const msg = document.getElementById('message');
  const countEl = document.getElementById('count');
  const btn = document.getElementById('inc');
  let count = 0;
  if (msg) msg.textContent = '欢迎使用基础程序！';
  if (btn && countEl) {
    btn.addEventListener('click', () => {
      count++;
      countEl.textContent = count;
    });
  }
});
