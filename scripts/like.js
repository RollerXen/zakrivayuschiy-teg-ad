/* Лайки и диалоговое окно */

document.querySelectorAll('.note').forEach((note) => {
  const heart = note.querySelector('.like-icon');
  const iconButton = note.querySelector('.card__icon-button');
  const likeButton = note.querySelector('.card__like-button');
  const label = likeButton.querySelector('.button__text');
  let pendingTimer = null;

  const switchLike = () => {
    const isLiked = heart.classList.toggle('is-liked');
    if (pendingTimer) {
      clearTimeout(pendingTimer);
    }
    pendingTimer = setTimeout(() => {
      label.textContent = isLiked ? 'Unlike' : 'Like';
    }, 500);
  };

  iconButton.addEventListener('click', switchLike);
  likeButton.addEventListener('click', switchLike);
});

const saveButton = document.querySelector('.save-button');
const modal = document.querySelector('.dialog');
const confirmButton = document.querySelector('.dialog__button');

if (saveButton && modal) {
  saveButton.addEventListener('click', () => {
    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
  });
}

if (confirmButton && modal) {
  confirmButton.addEventListener('click', () => {
    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  });
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal && typeof modal.close === 'function') {
      modal.close();
    }
  });
}
