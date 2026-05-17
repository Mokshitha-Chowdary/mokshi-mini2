const books = [

{
    id:1,
    title:"Java Programming",
    author:"James Gosling",
    price:499,
    image:"https://m.media-amazon.com/images/I/61sXBXmAWML.jpg"
},

{
    id:2,
    title:"Spring Boot Guide",
    author:"Rod Johnson",
    price:699,
    image:"https://m.media-amazon.com/images/I/81WcnNQ-TBL.jpg"
},

{
    id:3,
    title:"JavaScript Basics",
    author:"Brendan Eich",
    price:399,
    image:"https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg"
}

];

let cart = [];

const booksContainer = document.getElementById("booksContainer");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");
const searchBar = document.getElementById("searchBar");

function displayBooks(bookList){

    booksContainer.innerHTML = "";

    bookList.forEach(book => {

        booksContainer.innerHTML += `

        <div class="book-card">

            <img src="${book.image}" alt="${book.title}">

            <h3>${book.title}</h3>

            <p>Author: ${book.author}</p>

            <p>Price: ₹${book.price}</p>

            <button onclick="addToCart(${book.id})">
                Add to Cart
            </button>

        </div>

        `;

    });

}

displayBooks(books);

function addToCart(id){

    const book = books.find(item => item.id === id);

    cart.push(book);

    updateCart();

}

function updateCart(){

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index) => {

        total += item.price;

        cartItems.innerHTML += `

        <div class="cart-item">

            <div>
                <h4>${item.title}</h4>
                <p>₹${item.price}</p>
            </div>

            <button class="remove-btn"
            onclick="removeFromCart(${index})">
                Remove
            </button>

        </div>

        `;

    });

    totalPrice.innerText = `Total: ₹${total}`;

    cartCount.innerText = cart.length;

}

function removeFromCart(index){

    cart.splice(index,1);

    updateCart();

}

function checkout(){

    if(cart.length === 0){

        alert("Cart is empty!");

        return;

    }

    alert("Order placed successfully!");

    cart = [];

    updateCart();

}

function viewCart(){

    document.getElementById("cartSection")
    .scrollIntoView({behavior:"smooth"});

}

searchBar.addEventListener("keyup", () => {

    const value = searchBar.value.toLowerCase();

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(value)
    );

    displayBooks(filteredBooks);

});