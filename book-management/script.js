const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const categoryInput = document.getElementById("category");
const yearInput = document.getElementById("year");
const ratingInput = document.getElementById("rating");
const imageInput = document.getElementById("bookImage");

const bookList = document.getElementById("bookList");
const addButton = document.getElementById("addBook");
const searchInput = document.getElementById("search");

const filterCategory = document.getElementById("filterCategory");
const sortBooks = document.getElementById("sortBooks");

const totalBooks = document.getElementById("totalBooks");
const toggleDark = document.getElementById("toggleDark");

let books = JSON.parse(localStorage.getItem("books")) || [];



/* ======================
   THÊM SÁCH
====================== */

addButton.addEventListener("click", function(){

const file = imageInput.files[0];

if(file){

const reader = new FileReader();

reader.onload = function(){

saveBook(reader.result);

};

reader.readAsDataURL(file);

}else{

saveBook("");

}

});


function saveBook(imageURL){

const book = {

title: titleInput.value,
author: authorInput.value,
category: categoryInput.value,
year: yearInput.value,
rating: ratingInput.value,
image: imageURL

};

books.push(book);

localStorage.setItem("books", JSON.stringify(books));

displayBooks();

clearForm();

}



/* ======================
   HIỂN THỊ SÁCH
====================== */

function displayBooks(list = books){

bookList.innerHTML = "";

totalBooks.textContent = "Tổng số sách: " + books.length;

list.forEach(function(book,index){

const card = `
<div class="book-card">

<img src="${book.image || 'https://picsum.photos/200/300?random='+index}">

<div class="book-title">${book.title}</div>

<p>Tác giả: ${book.author}</p>
<p>Thể loại: ${book.category}</p>
<p>Năm: ${book.year}</p>
<p>Đánh giá: ${"⭐".repeat(book.rating)}</p>

<button onclick="editBook(${index})">Sửa</button>
<button onclick="deleteBook(${index})">Xóa</button>

</div>
`;

bookList.innerHTML += card;

});

}



/* ======================
   XÓA SÁCH
====================== */

function deleteBook(index){

books.splice(index,1);

localStorage.setItem("books", JSON.stringify(books));

displayBooks();

}



/* ======================
   SỬA SÁCH
====================== */

function editBook(index){

titleInput.value = books[index].title;
authorInput.value = books[index].author;
categoryInput.value = books[index].category;
yearInput.value = books[index].year;
ratingInput.value = books[index].rating;

books.splice(index,1);

localStorage.setItem("books", JSON.stringify(books));

displayBooks();

}



/* ======================
   TÌM KIẾM
====================== */

searchInput.addEventListener("keyup", function(){

const keyword = searchInput.value.toLowerCase();

const filtered = books.filter(function(book){

return book.title.toLowerCase().includes(keyword);

});

displayBooks(filtered);

});



/* ======================
   LỌC THỂ LOẠI
====================== */

filterCategory.addEventListener("change", function(){

const category = filterCategory.value;

if(category === "all"){

displayBooks();

}else{

const filtered = books.filter(function(book){

return book.category === category;

});

displayBooks(filtered);

}

});



/* ======================
   SẮP XẾP
====================== */

sortBooks.addEventListener("change", function(){

const type = sortBooks.value;

let sorted = [...books];

if(type === "title"){

sorted.sort((a,b)=>a.title.localeCompare(b.title));

}

if(type === "year"){

sorted.sort((a,b)=>a.year - b.year);

}

if(type === "rating"){

sorted.sort((a,b)=>b.rating - a.rating);

}

displayBooks(sorted);

});



/* ======================
   DARK MODE
====================== */

toggleDark.addEventListener("click", function(){

document.body.classList.toggle("dark");

});



/* ======================
   XÓA INPUT SAU KHI THÊM
====================== */

function clearForm(){

titleInput.value="";
authorInput.value="";
categoryInput.value="";
yearInput.value="";
ratingInput.value="1";
imageInput.value="";

}



displayBooks();