export class Person {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getInfo() {
        return `${this.name} (id: ${this.id})`;
    }
}
