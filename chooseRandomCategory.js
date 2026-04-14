// STEP 2: Напишите функцию, которая выбирает случайную категорию
var chooseRandomCategory = function (categories) {
  // Выбираем случайный индекс от 0 до количества категорий - 1
  var randomArrayIndex = Math.floor(Math.random() * categories.length);

  // Возвращаем объект категории по этому индексу
  return categories[randomArrayIndex];
};
