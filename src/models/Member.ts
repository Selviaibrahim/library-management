import { Person } from "./Person.js";
import { Book } from "./Book.js";

export class Member extends Person {
  getId() {
    throw new Error("Method not implemented.");
  }
  public borrowedBooks: Book[] = [];

  constructor(id: string, name: string) {
    super(id, name);
  }

  borrowBook(book: Book) {
    this.borrowedBooks.push(book);
  }

returnBook(title: string) {
  this.borrowedBooks = this.borrowedBooks.filter(b => b.title !== title);
}
  listBorrowed(): string[] {
    return this.borrowedBooks.map(b => b.title);
  }
}
