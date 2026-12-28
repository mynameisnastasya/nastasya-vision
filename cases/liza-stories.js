// The anchors also work as direct video links without JavaScript.
(() => {
  const clips = Array.from(document.querySelectorAll('.lz-clip'));
  if (!clips.length || !window.HTMLDialogElement?.prototype.showModal) return;
  const en = document.documentElement.lang === 'en';
  const dialog = document.createElement('dialog');
  dialog.className = 'lz-dialog';
  dialog.setAttribute('aria-labelledby', 'lz-clip-name');
  dialog.innerHTML = `
    <div class="lz-row">
      <span aria-live="polite" id="lz-clip-name"></span>
      <button type="button" autofocus aria-label="${en ? 'Close video' : 'Закрыть видео'}">×</button>
    </div>
    <video muted playsinline controls preload="none" aria-labelledby="lz-clip-name"></video>
    <a class="lz-fallback" hidden>${en ? 'Open MP4' : 'Открыть файл MP4'}</a>
    <div class="lz-row">
      <button type="button" aria-label="${en ? 'Previous video' : 'Предыдущий ролик'}">←</button>
      <span class="lz-counter"></span>
      <button type="button" aria-label="${en ? 'Next video' : 'Следующий ролик'}">→</button>
    </div>`;
  document.body.append(dialog);
  const video = dialog.querySelector('video');
  const fallback = dialog.querySelector('a');
  const [close, prev, next] = dialog.querySelectorAll('button');
  let current = 0;
  function view(index) {
    current = (index + clips.length) % clips.length;
    const clip = clips[current];
    dialog.querySelector('#lz-clip-name').textContent = clip.dataset.name;
    dialog.querySelector('.lz-counter').textContent = (current + 1) + ' / ' + clips.length;
    fallback.hidden = true;
    fallback.href = clip.href;
    video.poster = clip.querySelector('img').src;
    video.src = clip.href;
    video.play().catch(() => { /* Native controls allow a manual start. */ });
  }
  clips.forEach((clip, index) => {
    clip.setAttribute('aria-haspopup', 'dialog');
    clip.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      dialog.showModal();
      view(index);
    });
  });
  close.onclick = () => dialog.close();
  prev.onclick = () => view(current - 1);
  next.onclick = () => view(current + 1);
  video.onerror = () => { if (dialog.open && video.hasAttribute('src')) fallback.hidden = false; };
  dialog.addEventListener('keydown', event => {
    if (event.target === video || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      view(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
})();
