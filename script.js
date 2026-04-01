let cart = [];

function addToCart(book){

cart.push(book);

document.getElementById("cart-count").innerText = cart.length;

let li = document.createElement("li");
li.innerText = book;

document.getElementById("cart-items").appendChild(li);

}

function rate(star){

let stars = star.parentElement.children;

for(let i=0;i<stars.length;i++){
stars[i].style.color="black";
}

star.style.color="gold";

}

function searchBooks(){

let input = document.getElementById("search").value.toLowerCase();

let books = document.getElementsByClassName("book-card");

for(let i=0;i<books.length;i++){

let title = books[i].getElementsByClassName("book-title")[0].innerText.toLowerCase();

if(title.includes(input)){
books[i].style.display="block";
}
else{
books[i].style.display="none";
}

}

}