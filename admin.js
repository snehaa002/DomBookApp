const DEFAULT_IMAGE_URL = 'https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg';

let books = [];

// Elements
const form = document.getElementById('book-form');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const categorySelect = document.getElementById('category');
const booksGrid = document.getElementById('books-grid');
const sortAscBtn = document.getElementById('sort-asc');
const sortDescBtn = document.getElementById('sort-desc');
const filterSelect = document.getElementById('filter');

function createBookObject(title, author, category){
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2,7),
    title: title.trim(),
    author: author.trim(),
    category,
    imageUrl: DEFAULT_IMAGE_URL
  };
}

function renderBooks(){
  const filter = filterSelect.value;
  let list = books.slice();
  if(filter !== 'All'){
    list = list.filter(b => b.category === filter);
  }

  if(list.length === 0){
    booksGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#666">No books to show</p>';
    return;
  }

  booksGrid.innerHTML = '';
  list.forEach(book => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = book.imageUrl;
    img.alt = book.title;

    const h3 = document.createElement('h3');
    h3.textContent = book.title;

    const pAuthor = document.createElement('p');
    pAuthor.textContent = 'By ' + book.author;

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = book.category;

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = 'Delete';
    del.dataset.id = book.id;
    del.addEventListener('click', () => {
      deleteBook(book.id);
    });

    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(pAuthor);
    card.appendChild(meta);
    card.appendChild(del);

    booksGrid.appendChild(card);
  });
}

function deleteBook(id){
  books = books.filter(b => b.id !== id);
  renderBooks();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = titleInput.value;
  const author = authorInput.value;
  const category = categorySelect.value;
  if(!title || !author) return;
  const book = createBookObject(title, author, category);
  books.push(book);
  form.reset();
  renderBooks();
});

sortAscBtn.addEventListener('click', () => {
  books.sort((a,b) => a.title.localeCompare(b.title, undefined, {sensitivity:'base'}));
  renderBooks();
});

sortDescBtn.addEventListener('click', () => {
  books.sort((a,b) => b.title.localeCompare(a.title, undefined, {sensitivity:'base'}));
  renderBooks();
});

filterSelect.addEventListener('change', () => {
  renderBooks();
});