const myLibrary = [];

function Book(title, author, pages, read, id) {
    if (!new.target) {
        throw Error("Use 'new' operator to call the constructor");
    }

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
}

// Takes book details, creates new Book (w/ unique ID) and appends to myLibrary
function addBookToLibrary(title, author, pages, read) {
    const id = self.crypto.randomUUID();
    const book = new Book(title, author, pages, read, id);
    myLibrary.push(book);
}

// For each Book in myLibrary, display as a row on a table
function displayLibrary() {
   const table= document.querySelector("tbody");

    for (const book of myLibrary) {
        const title = document.createElement("td");
        title.textContent = book.title;

        const author = document.createElement("td");
        author.textContent = book.author;

        const pages = document.createElement("td");
        pages.textContent = book.pages;

        const read = document.createElement("td");
        read.textContent = book.read;

        const row = document.createElement("tr");
        row.appendChild(title);
        row.appendChild(author);
        row.appendChild(pages);
        row.appendChild(read);
        table.appendChild(row);
    }
}

addBookToLibrary("To Kill A Mockingbird", "Harper Lee", 336, "Read");
addBookToLibrary("1984", "George Orwell", 328, "Unread");
addBookToLibrary("Pride and Prejudice", "Jane Austen", 435, "Read");
addBookToLibrary("The Great Gatsby", "F. Scott FitzGerald", 208,"Read");
addBookToLibrary("The Catcher in the Rye", "J.D. Salinger", 234, "Unread");