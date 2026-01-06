// Simple status highlight
document.querySelectorAll('.task-card select').forEach(s => {
  s.addEventListener('change', e => s.closest('.task-card').style.borderColor = '#22d3ee');
});
