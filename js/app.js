async function loadBooks() {
  try {
    const response = await fetch('data/books.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const books = await response.json();
    displayBooks(books);
  } catch (error) {
    console.error('Erreur lors du chargement des livres :', error);
  }
}
function displayBooks(books){
    const container= document.querySelector("#book-list");

    for (const book of books) {
        const card= document.createElement("div");
        const bookimg=document.createElement("img") ;
        bookimg.setAttribute("src",book.image);
        const divcardbody = document.createElement("div");
        const booktitre = document.createElement("h5");
        booktitre.textContent= book.title;
        const bookauth= document.createElement("p");
        bookauth.textContent= book.author;
        const bookrating=document.createElement("p");
        bookrating.textContent= '★' + book.rating;
        const detailbtn = document.createElement("button");
        detailbtn.setAttribute("data-id",book.id);
        detailbtn.textContent = "Voir Details";

        card.classList.add("card","col","m-1","p-0");
        bookimg.classList.add("card-img-top","book-img","p-2", "h-100");
        divcardbody.classList.add("card-body");
        detailbtn.classList.add("btn","btn-primary","view");
        bookrating.classList.add("text-warning");

        divcardbody.append(booktitre,bookauth,bookrating,detailbtn);
        card.append(bookimg,divcardbody);
        container.appendChild(card);
    }
    addEvents();
}
function addEvents(){
    document.querySelectorAll(".view").forEach(btn => {
        btn.addEventListener("click", function(){
            let id = this.dataset.id;
            window.location.href = `book.html?id=${id}`;
    })
})
}
loadBooks();