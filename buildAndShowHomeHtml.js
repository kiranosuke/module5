function buildAndShowHomeHtml (categories) {
  // Загружаем сниппет главной страницы
  $ajaxUtils.sendGetRequest(
    homeHtmlUrl,
    function (homeHtml) {
      // STEP 3: Вызовите функцию chooseRandomCategory, чтобы получить случайную категорию
      var chosenCategory = chooseRandomCategory(categories);
      var chosenCategoryShortName = chosenCategory.short_name;

      // STEP 4: Замените {{randomCategoryShortName}} в homeHtml на выбранный short_name
      // Важно: оберните имя в одиночные кавычки, чтобы получилось '$dc.loadMenuItems('NAME')'
      var homeHtmlToInsertIntoMain = insertProperty(homeHtml, "randomCategoryShortName", "'" + chosenCategoryShortName + "'");

      // Вставляем измененный HTML на страницу
      insertHtml("#main-content", homeHtmlToInsertIntoMain);
    },
    false); // Мы не хотим парсить как JSON, так как это HTML-файл
}
