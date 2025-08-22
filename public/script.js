document.addEventListener('DOMContentLoaded', function() {
    const bookForm = document.getElementById('bookForm');
    const searchInput = document.getElementById('search');
    const bookTableBody = document.getElementById('bookTableBody');

    // Load books when page loads
    loadBooks();

    // Form submission
    bookForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addBook();
    });

    // Search functionality
    searchInput.addEventListener('input', function() {
        searchBooks(this.value);
    });

    // Load books from server
    function loadBooks() {
        fetch('/api/books')
            .then(response => response.json())
            .then(books => {
                renderBooks(books);
            })
            .catch(error => console.error('Error:', error));
    }

    // Add new book
    function addBook() {
        const book = {
            sno: document.getElementById('sno').value.trim(),
            callNo: document.getElementById('callNo').value.trim(),
            title: document.getElementById('bookName').value.trim(),
            author: document.getElementById('author').value.trim(),
            publisher: document.getElementById('publisher').value.trim(),
            driveLink: document.getElementById('driveLink').value.trim()
        };

        fetch('/api/books', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(book)
        })
        .then(response => response.json())
        .then(data => {
            loadBooks(); // Refresh the book list
            bookForm.reset(); // Reset the form
        })
        .catch(error => console.error('Error:', error));
    }

    // Search books
    function searchBooks(term) {
        if (term.length > 0) {
            fetch(`/api/books/search?term=${encodeURIComponent(term)}`)
                .then(response => response.json())
                .then(books => {
                    renderBooks(books);
                })
                .catch(error => console.error('Error:', error));
        } else {
            loadBooks(); // Load all books if search is empty
        }
    }

    // Render books to the table
    function renderBooks(books) {
        bookTableBody.innerHTML = '';

        if (books.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td colspan="6">
                    <div class="empty-state">
                        <i class="fas fa-book"></i>
                        <h3>No books found</h3>
                        <p>Currently there are no books available</p>
                    </div>
                </td>
            `;
            bookTableBody.appendChild(row);
            return;
        }

        books.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${book.sno}</td>
                <td>${book.call_no}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.publisher}</td>
                <td>
                    <a href="${book.drive_link}" target="_blank" class="download-btn">
                        <i class="fas fa-download"></i> Download
                    </a>
                </td>
            `;
            bookTableBody.appendChild(row);
        });
    }
});  