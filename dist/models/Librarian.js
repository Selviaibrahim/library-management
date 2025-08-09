import { Person } from "./Person.js";
export class Librarian extends Person {
    constructor(id, name) {
        super(id, name);
    }
    addBook(library, book) {
        library.addBook(book);
    }
}
