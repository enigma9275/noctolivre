function hideAll() {
  document.querySelectorAll('.page').forEach(p =>
    p.classList.add('hidden')
  );
}

function showLanding() {
  hideAll();
  document.getElementById('landing').classList.remove('hidden');
}

function showForm() {
  hideAll();
  document.getElementById('form-page').classList.remove('hidden');
}

function showLibrary() {
  hideAll();
  document.getElementById('library-page').classList.remove('hidden');
  displayLibrary();
}

document.getElementById('book-form').addEventListener('submit', e => {
  e.preventDefault();

  let books = JSON.parse(localStorage.getItem('books') || '[]');

  books.push({
    name: bookName.value,
    author: author.value,
    genre: genre.value,
    rating: rating.value,
    review: review.value
  });

  localStorage.setItem('books', JSON.stringify(books));
  e.target.reset();
  showLibrary();
});

function displayLibrary() {
  let books = JSON.parse(localStorage.getItem('books') || '[]');
  let library = document.getElementById('library');
  library.innerHTML = '';

  books.forEach(book => {
    let div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <h3>${book.name}</h3>
      <p>${book.author}</p>
      <p>${'⭐'.repeat(book.rating)}</p>
      <p>${book.review}</p>
    `;
    library.appendChild(div);
  });
}
