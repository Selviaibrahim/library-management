
export abstract class Person {
  protected id: string;
  protected name: string;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  getInfo(): string {
    return `${this.name} (id: ${this.id})`;
  }
}
