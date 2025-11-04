
document.addEventListener("DOMContentLoaded", () => {
    const menuItems = document.querySelectorAll('.menu li');
  
    menuItems.forEach(item => {
      item.addEventListener('click', () => {
        menuItems.forEach(li => li.classList.remove('active'));
        item.classList.add('active');
      });
    });
  });
  