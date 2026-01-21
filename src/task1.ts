// 1.Create a TypeScript program that calculates the area of a rectangle using type annotations
// 2.Write a function that takes a variable number of arguments
// (using rest parameters) and returns their sum
// 4.Create an enum for days of the week and print the current day
//1
interface Rectangle {
  height: number;
  width: number;
}

function getRectSurface(rect: Rectangle): number {
  return rect.height * rect.width;
}

const rect: Rectangle = {
  height: 12,
  width: 12,
};

console.log(getRectSurface(rect));
//2
function getSum(...args: number[]): number {
  return args.reduce(
    (accumulator, currentValue) => accumulator + currentValue,
    0,
  );
}

console.log(getSum(1, 2, 3, 4, 5));

//3
enum WeekDay {
  Sunday,
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
}

const todayNumber = new Date().getDay();

function getWeekDay(): string {
  const todayNumber = new Date().getDay();
  return WeekDay[todayNumber];
}

console.log(getWeekDay());
