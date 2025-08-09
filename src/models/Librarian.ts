import { Person } from "./Person.js";
import { Library } from "../Library.js";
import { Book } from "./Book.js";

export class Librarian extends Person {
  constructor(id: string, name: string) {
    super(id, name);
  }

  addBook(library: Library, book: Book) {
    library.addBook(book);
  }


}
