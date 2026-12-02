const getMonthName = require("./getMonthName");

console.log(getMonthName(1));   // January
console.log(getMonthName(12));  // December
console.log(getMonthName(5));   // May
console.log(getMonthName(0));   // Invalid Month
console.log(getMonthName(13));  // Invalid Month