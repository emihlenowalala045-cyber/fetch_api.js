
// 1. STORE THE API BASE URL
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";


// 2. GET ALL BOOKS USING .THEN()
fetch(API_URL)
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to get books");
        }
        return response.json();
    })
    .then(data => {
        console.log("All books:", data.books);
    })
    .catch(error => {
        console.log("Something went wrong: " + error.message);
    });


// 3. GET ALL BOOKS USING ASYNC/AWAIT
async function getBooks() {
    try {
        let response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to get books");
        }

        let data = await response.json();

        console.log("All books:", data.books);

    } catch (error) {
        console.log("Could not get books: " + error.message);
    }
}

getBooks();


// 4. GET ONE BOOK BY ID
async function getBook(id) {
    try {
        let response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to get books");
        }

        let data = await response.json();

        let book = data.books.find(book => book.id === id);

        if (!book) {
            throw new Error("Book not found");
        }

        console.log(`Title: ${book.title}, Year: ${book.year}`);

    } catch (error) {
        console.log("Could not get book: " + error.message);
    }
}

getBook(1);


// 5. TEST AN ERROR USING BOOK 999
getBook(999);


// 6. TRY...CATCH
// Try and catch are already used in the functions above.
// They display friendly error messages if something goes wrong.


// 7. GET AUTHORS AND MEMBERS USING PROMISE.ALL()
async function getAuthorsAndMembers() {
    try {
        let response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not fetch data");
        }

        let data = await response.json();

        let results = await Promise.all([
            Promise.resolve(data.authors),
            Promise.resolve(data.members)
        ]);

        let authors = results[0];
        let members = results[1];

        console.log("Authors:", authors);
        console.log("Members:", members);

    } catch (error) {
        console.log("Something went wrong: " + error.message);
    }
}

getAuthorsAndMembers();
