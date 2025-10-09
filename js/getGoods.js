const getGoods = () => {

  const allLinksMenu = document.querySelectorAll('.navigation-link');

  const getData = () => {
    fetch('https://test2-471e5-default-rtdb.firebaseio.com/db.json')
      .then(res => res.json())
      .then(data => {
        // console.log(data);
        localStorage.setItem('goods', JSON.stringify(data));
        // console.log(localStorage.getItem('goods'));
      })
  }

  allLinksMenu.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      getData();

    })
  })

  // localStorage.setItem('goods', JSON.stringify([1, 12, 44, 445]));
  // const goods = JSON.parse(localStorage.getItem('goods'));
  //
  // localStorage.removeItem('goods');
  // console.log(goods);
  // console.log(localStorage);
}

getGoods();