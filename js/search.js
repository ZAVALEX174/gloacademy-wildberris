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

  searchBtn.addEventListener('click', (e) => {
    let inputValue = searchInput.value;
    console.log(inputValue);
  });
}

search();