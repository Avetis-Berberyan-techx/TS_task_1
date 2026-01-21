// Task
class EmployeeCustom {
    employee;
    constructor(name, age, email) {
        this.employee = {
            name: name,
            age: age,
            email: email,
        };
    }
    getInfo() {
        return `name:${this.employee.name}, age:${this.employee.age}, email:${this.employee.email};`;
    }
}
const emp = new EmployeeCustom("John Doe", 30, "john.doe@example.com");
console.log(emp.getInfo());
const handleInput = (val) => {
    if (typeof val === "string") {
        console.log(`${val} is string`);
    }
    else {
        console.log(`${val} is number`);
    }
    return val;
};
handleInput("Hello World");
handleInput(42);
//3
class Shape {
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius ** 2;
    }
}
class Rect extends Shape {
    w;
    h;
    constructor(width, height) {
        super();
        this.w = width;
        this.h = height;
    }
    calculateArea() {
        return this.w * this.h;
    }
}
const circle = new Circle(5);
console.log("Circle area:", circle.calculateArea());
const rectangle = new Rect(4, 6);
console.log("Rectangle area:", rectangle.calculateArea());
