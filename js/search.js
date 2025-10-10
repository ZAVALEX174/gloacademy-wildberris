const search = function () {
  const searchInput = document.querySelector('.search-block > input');
  const searchBtn = document.querySelector('.search-block > button');

  // searchInput.addEventListener('input', (e) => {
  //   console.log(e.target.value);
  // })

  // Усложнённое задание:
  // В файле search.js вместо обработчика события на элементе input написать
  // обработчик события click на кнопке и по этому события выводить input.value
  // в консоль

  try {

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

    const getData = (value) => {
      fetch('https://test2-471e5-default-rtdb.firebaseio.com/db.json')
        .then(res => res.json())
        .then(data => {
          const array = data.filter((good) => good.name.toLowerCase().includes(value.toLowerCase())
          )
          console.log(value);

          localStorage.setItem('goods', JSON.stringify(array));

          if (window.location.pathname !== '/gloacademy-wildberris/goods.html') {
            window.location.href = '/gloacademy-wildberris/goods.html'
          } else {
            renderGoods(array);
          }

        })
    }


    searchBtn.addEventListener('click', (e) => {
      let inputValue = searchInput.value;
      getData(inputValue);
    })
  } catch (error) {
    console.error('Уважаемый верстальщик, верните класс пожалуйста)))');
  }
}

search();