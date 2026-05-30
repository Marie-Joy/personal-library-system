const API_URL = "api/";

const bookForm = document.getElementById("bookForm");
const bookTable = document.getElementById("bookTable");
const submitBtn = document.getElementById("submitBtn");

function loadBooks() {
    fetch(API_URL + "read.php")
        .then(response => response.json())
        .then(data => {
            bookTable.innerHTML = "";

            data.forEach(book => {
                bookTable.innerHTML += `
                    <tr>
                        <td>${book.title}</td>
                        <td>${book.author}</td>
                        <td>${book.genre}</td>
                        <td>${book.year_published}</td>
                        <td>
                            <button class="edit-btn" onclick="editBook(${book.id}, '${book.title}', '${book.author}', '${book.genre}', ${book.year_published})">Edit</button>
                            <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

bookForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("bookId").value;

    const bookData = {
        id: id,
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        genre: document.getElementById("genre").value,
        year_published: document.getElementById("year_published").value
    };

    let endpoint = id ? "update.php" : "create.php";

    fetch(API_URL + endpoint, {
        method: "POST",
        body: JSON.stringify(bookData)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
        bookForm.reset();
        document.getElementById("bookId").value = "";
        submitBtn.textContent = "Add Book";
        loadBooks();
    });
});

function editBook(id, title, author, genre, year) {
    document.getElementById("bookId").value = id;
    document.getElementById("title").value = title;
    document.getElementById("author").value = author;
    document.getElementById("genre").value = genre;
    document.getElementById("year_published").value = year;

    submitBtn.textContent = "Update Book";
}

function deleteBook(id) {
    if (confirm("Are you sure you want to delete this book?")) {
        fetch(API_URL + "delete.php", {
            method: "POST",
            body: JSON.stringify({ id: id })
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
            loadBooks();
        });
    }
}

loadBooks();