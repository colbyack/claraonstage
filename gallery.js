(() => {
  const gallery = document.querySelector('.gallery');
  const viewer = document.querySelector('#photo-viewer');
  if (!gallery || !viewer || typeof viewer.showModal !== 'function') return;

  const enlarged = viewer.querySelector('img');
  const close = viewer.querySelector('button');
  let opener;

  gallery.addEventListener('click', event => {
    const link = event.target.closest('.gallery > a');
    if (!link || !link.querySelector('img') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    opener = link;
    enlarged.src = link.href;
    enlarged.alt = link.querySelector('img').alt;
    viewer.classList.toggle('pointer-open', event.detail > 0);
    if (!viewer.open) viewer.showModal();
  });

  viewer.addEventListener('keydown', () => viewer.classList.remove('pointer-open'));
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    viewer.classList.remove('pointer-open');
    if (opener) opener.focus({ preventScroll: true });
  });
})();
