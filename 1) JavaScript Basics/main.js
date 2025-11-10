 // Меняем заголовок
 const title = document.getElementById('title');
 title.textContent = "Новый заголовок";

 // Меняем текст параграфа
 const paragraph = document.getElementById('text');
 paragraph.textContent = "Это новый текст параграфа.";

 // Подменяем картинку
 const img = document.getElementById('image');
 img.src = "https://picsum.photos/300";  // картинка заменится на случайную
 img.alt = "Новое изображение";

//  Задания 2

const ul = document.createElement('ul');
document.body.appendChild(ul);

// Добавляем 5 элементов li с помощью цикла
for (let i = 1; i <= 5; i++) {
  const li = document.createElement('li');
  li.textContent = "Элемент " + i;
  ul.appendChild(li);
}

// Удаляем последний элемент
ul.lastChild.remove();