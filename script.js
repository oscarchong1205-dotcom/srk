// Smooth page scroll interactive function
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetBlock = document.querySelector(targetId);
    targetBlock.scrollIntoView({
      behavior: "smooth"
    });
  })
})