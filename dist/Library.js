export class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
        console.log(`Added book: "${book.title}" by ${book.author}`);
    }
    registerMember(member) {
        this.members.push(member);
        console.log(`Member registered: ${member.getInfo()}`);
    }
    findBookByTitle(title) {
        for (let book of this.books) {
            if (book.title === title) {
                return book;
            }
        }
        return undefined;
    }
    findMemberById(id) {
        for (let member of this.members) {
            if (member.id === id) {
                return member;
            }
        }
        return undefined;
    }
    borrowBook(title, memberId) {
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
    returnBook(title, memberId) {
        const book = this.findBookByTitle(title);
        const member = this.findMemberById(memberId);
        if (!book || !member)
            return false;
        book.return();
        member.returnBook(title);
        console.log(`${member.getInfo()} returned "${book.title}"`);
        return true;
    }
    listAvailableBooks() {
        return this.books
            .filter(b => b.available)
            .map(b => b.title);
    }
}
