const getGoods = () => {

  const allLinksMenu = document.querySelectorAll('.navigation-link');
  const moreBtn = document.querySelector('.more');


  const renderGoods = (goods) => {

    const cardBox = document.querySelector('.long-goods-list');
    cardBox.innerHTML = '';

    goods.forEach((good) => {
      const goodBlock = document.createElement('div');
      goodBlock.classList.add('col-lg-3');
      goodBlock.classList.add('col-sm-6');

      goodBlock.innerHTML = `
      <div class="goods-card">
        <span class="label ${good.label ? null : 'd-none'}">${good.label}</span>
        <img src="db/${good.img}" alt="image: ${good.name}" class="goods-image">
        <h3 class="goods-title">${good.name}</h3>
        <p class="goods-description">${good.description}</p>       
        <button class="button goods-card-btn add-to-cart" data-id="${good.id}">
        <span class="button-price">$ ${good.price}</span>
        </button>
      </div>
      `

      cardBox.appendChild(goodBlock);
    })
  }

  const getData = (value, category) => {
    fetch('https://test2-471e5-default-rtdb.firebaseio.com/db.json')
      .then(res => res.json())
      .then(data => {
        const array = category ? data.filter((item) => item[category] === value) : data;

        localStorage.setItem('goods', JSON.stringify(array));

        if (window.location.pathname !== '/gloacademy-wildberris/goods.html') {
          window.location.href = '/gloacademy-wildberris/goods.html'
        } else {
          renderGoods(array);
        }

      })
  }

  allLinksMenu.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      const linkValue = link.textContent;
      const category = link.dataset.field;

      getData(linkValue, category);

    })
  })

  // Усложнённое задание:
  //   На главной странице index.html есть кнопка View All (см скрин)
  // Реализовать получение данных и переход на страницу goods.html.
  //   Должен быть отрисован полный список продукции

  if (moreBtn) {
    moreBtn.addEventListener('click', (e) => {

      getData();
    })
  }

  if (localStorage.getItem('goods') && window.location.pathname === '/gloacademy-wildberris/goods.html') {
    renderGoods(JSON.parse(localStorage.getItem('goods')));
  }
}

getGoods();