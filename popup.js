document.addEventListener('DOMContentLoaded', () => {
  const linkList = document.getElementById('link-list');
  const copyBtn = document.getElementById('copy-btn');

  // Lấy tất cả các tab trong cửa sổ hiện tại
  chrome.tabs.query({ currentWindow: true }, (tabs) => {
    // Sắp xếp các tab theo thứ tự index (từ trái sang phải)
    tabs.sort((a, b) => a.index - b.index);

    // Trích xuất URL và nối lại bằng dấu xuống dòng
    const urls = tabs.map(tab => tab.url).join('\n');
    linkList.value = urls;
  });

  // Xử lý sự kiện click nút Copy
  copyBtn.addEventListener('click', () => {
    if (!linkList.value) return;

    navigator.clipboard.writeText(linkList.value).then(() => {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = 'Đã copy!';
      copyBtn.classList.add('copied');
      
      setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.classList.remove('copied');
      }, 2000);
    }).catch(err => {
      console.error('Lỗi khi copy: ', err);
      // Fallback nếu clipboard API bị lỗi
      linkList.select();
      document.execCommand('copy');
      
      const originalText = copyBtn.textContent;
      copyBtn.textContent = 'Đã copy!';
      copyBtn.classList.add('copied');
      
      setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.classList.remove('copied');
      }, 2000);
    });
  });
});
