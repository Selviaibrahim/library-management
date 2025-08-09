export class Book {
  public title: string;
  public author: string;
  public available: boolean;

  constructor(title: string, author: string) {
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
