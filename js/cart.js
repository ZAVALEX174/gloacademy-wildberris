const cart = function () {
  const cartBtn = document.querySelector('.button-cart');
  const modalCart = document.querySelector('#modal-cart');
  const modalCloseBtn = modalCart.querySelector('.modal-close');

  cartBtn.addEventListener('click', function () {
    modalCart.style.display = 'flex';
  });

  modalCloseBtn.addEventListener('click', function () {
    modalCart.style.display = '';
  })
}

cart();