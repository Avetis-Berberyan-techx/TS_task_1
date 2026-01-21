// Task

// 1.
// Create an interface Person with properties like name, age, and email.
// Implement this interface in a class Employee and add a method to display employee info

// 2.
// Write a program that uses union types to handle different types of inputs (e.g., string or number)
// You will hava a handleInput function that will take both string and number input, do something based on input type

// 3.
// Create an abstract class Shape with an abstract method calculateArea()
// Extend it with classes like Circle and Rectangle
// Implement calculateArea in child classes

// Testing the functionality
// Test the Employee class
// const emp = new Employee("John Doe", 30, "john.doe@example.com");
// emp.displayInfo();

// Test the union type function
// handleInput("Hello World");
// handleInput(42);

// Test the shape classes
// const circle = new Circle(5);
// console.log(`Circle Area: ${circle.calculateArea()}`);

// const rectangle = new Rectangle(10, 20);
// console.log(`Rectangle Area: ${rectangle.calculateArea()}`);

//1
interface Employee {
  name: string;
  age: number;
  email: string;
}

class EmployeeCustom {
  employee: Employee;

  constructor(name: string, age: number, email: string) {
    this.employee = {
      name: name,
      age: age,
      email: email,
    };
  }

  getInfo(): string {
    return `name:${this.employee.name}, age:${this.employee.age}, email:${this.employee.email};`;
  }
}

const emp = new EmployeeCustom("John Doe", 30, "john.doe@example.com");
console.log(emp.getInfo());

//2
type value = string | number;

const handleInput = (val: value): value => {
  if (typeof val === "string") {
    console.log(`${val} is string`);
  } else {
    console.log(`${val} is number`);
  }
  return val;
};

handleInput("Hello World");
handleInput(42);

//3

abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rect extends Shape {
  w: number;
  h: number;

  constructor(width: number, height: number) {
    super();
    this.w = width;
    this.h = height;
  }

  calculateArea(): number {
    return this.w * this.h;
  }
}

const circle = new Circle(5);
console.log("Circle area:", circle.calculateArea());

const rectangle = new Rect(4, 6);
console.log("Rectangle area:", rectangle.calculateArea());
