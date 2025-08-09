
import { Book } from "./models/Book.js";
import { Member } from "./models/Member.js";


export class Library {
  private books: Book[] = [];
  private members: Member[] = [];


  addBook(book: Book) {
    this.books.push(book); 
    console.log(`Added book: "${book.title}" by ${book.author}`);
  }

 
  registerMember(member: Member) {
    this.members.push(member); 
    console.log(`Member registered: ${member.getInfo()}`);
  }

  findBookByTitle(title: string): Book | undefined {
  for (let book of this.books) {
    if (book.title === title) {
      return book;
    }
  }
  return undefined;
}


findMemberById(id: string): Member | undefined {
  for (let member of this.members) {
    if ((member as any).id === id) {
      return member; 
    }
  }
  return undefined;
}

  borrowBook(title: string, memberId: string): boolean {
    const book = this.findBookByTitle(title);
    if (!book || !book.available) 
      return false; 
    const member = this.findMemberById(memberId); 
    if (!member) 
      return false; 
    book.borrow(); 
    member.borrowBook(book);
    console.log(`${member.getInfo()} borrowed "${book.title}"`);
    return true; 
  }

  returnBook(title: string, memberId: string): boolean {
    const book = this.findBookByTitle(title);
    const member = this.findMemberById(memberId);
    if (!book || !member)
       return false; 
    book.return(); 
    member.returnBook(title); 
    console.log(`${member.getInfo()}
     returned "${book.title}"`);
    return true; 
  }
  listAvailableBooks(): string[] {
    return this.books
      .filter(b => b.available) 
      .map(b => b.title);
  }
}
