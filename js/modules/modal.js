export function initModalEvents() {
  const modal = document.getElementById('post-modal');
  const closeBtn = document.querySelector('.close-btn');

  if (!modal || !closeBtn) return;

  const closeModal = () => modal.classList.remove('show');
  closeBtn.addEventListener('click', closeModal);
  window.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
}