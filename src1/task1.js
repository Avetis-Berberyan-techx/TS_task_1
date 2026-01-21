function getRectSurface(rect) {
    return rect.height * rect.width;
}
const rect = {
    height: 12,
    width: 12,
};
console.log(getRectSurface(rect));
//2
function getSum(...args) {
    return args.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}
console.log(getSum(1, 2, 3, 4, 5));
//3
var WeekDay;
(function (WeekDay) {
    WeekDay[WeekDay["Sunday"] = 0] = "Sunday";
    WeekDay[WeekDay["Monday"] = 1] = "Monday";
    WeekDay[WeekDay["Tuesday"] = 2] = "Tuesday";
    WeekDay[WeekDay["Wednesday"] = 3] = "Wednesday";
    WeekDay[WeekDay["Thursday"] = 4] = "Thursday";
    WeekDay[WeekDay["Friday"] = 5] = "Friday";
    WeekDay[WeekDay["Saturday"] = 6] = "Saturday";
})(WeekDay || (WeekDay = {}));
const todayNumber = new Date().getDay();
function getWeekDay() {
    const todayNumber = new Date().getDay();
    return WeekDay[todayNumber];
}
console.log(getWeekDay());
