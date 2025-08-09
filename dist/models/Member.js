import { Person } from "./Person.js";
export class Member extends Person {
    constructor(id, name) {
        super(id, name);
        this.borrowedBooks = [];
    }
    borrowBook(book) {
        this.borrowedBooks.push(book);
    }
    returnBook(title) {
        this.borrowedBooks = this.borrowedBooks.filter(b => b.title !== title);
    }
    listBorrowed() {
        return this.borrowedBooks.map(b => b.title);
    }
}
