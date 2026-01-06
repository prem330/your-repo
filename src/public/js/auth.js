// Subtle focus animation
document.querySelectorAll('input').forEach(i => {
  i.addEventListener('focus', () => i.style.boxShadow = '0 0 0 2px #22d3ee44');
  i.addEventListener('blur', () => i.style.boxShadow = 'none');
});
