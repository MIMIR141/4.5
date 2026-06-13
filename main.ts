class User {
  public static userName: string;
  private surname: string;
  protected age: number;

  constructor(n: string, s: string, a: number) {
    User.userName = n;
    this.surname = s;
    this.age = a;
  }

  public setAge(value: number): void {
    this.age = value;
  }

  public getAge(): number {
    return this.age;
  }
}

const person = new User('Jhonatan', 'Reid', 26);

console.log('Имя',User.userName);
console.log('Возраст',person.getAge());

person.setAge(29);
console.log('Обновленный возраст',person.getAge());