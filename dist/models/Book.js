export class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
        this.available = true;
    }
    borrow() {
        this.available = false;
    }
    return() {
        this.available = true;
    }
}
