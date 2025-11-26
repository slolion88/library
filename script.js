const myLibrary = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("Use 'new' operator to call the constructor.");
    }

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = self.crypto.randomUUID();
}

Book.prototype.toggleRead = function () {
    this.read = this.read ? false : true;
}

function addBookToLibrary(book) {
    myLibrary.push(book);
}

function displayLibrary() {
    const table = document.querySelector("tbody");

    // Remove any existing rows
    while (table.childElementCount > 0) {
        table.removeChild(table.firstChild);
    }

    // Add new rows based on current library - if empty, display filler text
    const fillerText = document.querySelector(".library-display#table-filler");
    if (myLibrary.length == 0) {
        fillerText.style.display = "block";
    } else {
        fillerText.style.display = "none";

        myLibrary.forEach(book => {
            const bookTitle = document.createElement("td");
            bookTitle.textContent = book.title;

            const bookAuthor = document.createElement("td");
            bookAuthor.textContent = book.author;

            const bookPages = document.createElement("td");
            bookPages.textContent = book.pages;

            const bookRead = document.createElement("td");
            const readButton = document.createElement("button");
            readButton.className = "read";
            readButton.textContent = book.read ? "Read" : "Unread";
            bookRead.appendChild(readButton);

            const newDelete = document.createElement("td");
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete";
            newDelete.appendChild(deleteButton);

            const newRow = document.createElement("tr");
            newRow.setAttribute("data-book_uuid", book.id);

            newRow.appendChild(bookTitle);
            newRow.appendChild(bookAuthor);
            newRow.appendChild(bookPages);
            newRow.appendChild(bookRead);
            newRow.appendChild(newDelete);

            table.appendChild(newRow);
        });
    }
}

function validateBookInput(event) {
    event.preventDefault();

    let title = document.forms["new-book"]["title"].value;
    if (title === "") {
        alert("A book title must be entered.");
        return false;
    } else {
        title = title.trim();
        for (const book of myLibrary) {
            if (title === book.title) {
                alert("This book is already on the shelf!");
                return false;
            }
        }
    }

    let author = document.forms["new-book"]["author"].value;
    if (author === "") {
        alert("A book author must be entered.");
        return false;
    } else {
        author = author.trim();
    }

    let pages = document.forms["new-book"]["pages"].value;
    if (pages === "") {
        alert("The page count must be entered.");
        return false;
    }

    let read = document.forms["new-book"]["read"].value;
    if (read === "select") {
        alert("Select whether or not this book has been read.");
        return false;
    } else {
        if (read === "read") {
            read = true;
        } else {
            read = false;
        }
    }

    addBookToLibrary(new Book(title, author, pages, read));
    document.querySelector("form").reset();
    displayLibrary();
    return true;
}

const displayButtons = document.querySelector(".main");
displayButtons.addEventListener("click", event => {
    if (event.target.nodeName === "BUTTON") {
        const bookID = event.target.parentElement.parentElement.dataset.book_uuid;
        const dialog = document.querySelector("dialog");

        switch (event.target.textContent) {
            case "New Book":
                dialog.showModal();
                break;
            case "Read":
            case "Unread":
                for (let i = 0; i < myLibrary.length; i++) {
                    if (bookID === myLibrary[i].id) {
                        myLibrary[i].toggleRead();
                        break;
                    }
                }
                break;
            case "Delete":
                for (let i = 0; i < myLibrary.length; i++) {
                    if (bookID === myLibrary[i].id) {
                        myLibrary.splice(i, 1);
                        break;
                    }
                }
                break;
            case "Add to Shelf":
            case "Cancel":
                dialog.close();
        }

        displayLibrary();
    }
});