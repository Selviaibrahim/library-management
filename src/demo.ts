import { Library } from "./Library.js";
import { Book } from "./models/Book.js";
import { Member } from "./models/Member.js";
import { Librarian } from "./models/Librarian.js";


const library = new Library();


const book1 = new Book("Me Before You", "Jojo Moyes");
const book2 = new Book("It Ends With Us", "Colleen Hoover");
const book3 = new Book("The Fault in Our Stars", "John Green");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log("Books after adding:", library.listAvailableBooks());


const member1 = new Member("M001", "Selvia");
library.registerMember(member1);
library.borrowBook("It Ends With Us", "M001");
console.log("Available books now:", library.listAvailableBooks());
library.returnBook("It Ends With Us", "M001");
console.log("Available books after return:", library.listAvailableBooks());


