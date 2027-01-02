// Task Q

function hasProperty(obj: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

console.log(hasProperty({ name: "BMW" }, "name"));  // true
console.log(hasProperty({ name: "BMW" }, "model")); // false

// Task P
// function objectToArray(obj: Record<string, any>): [string, any][] {
//   const result: [string, any][] = [];
//   for (const key in obj) {
//     result.push([key, obj[key]]);
//   }
//   return result;
// }
// console.log(objectToArray({ a: 10, b: 20 }));

// Task O
// function calculateSumOfNumbers(arr: any[]): number {
//   let sum = 0;
//   for (const item of arr) {
//     if (typeof item === "number" && !Number.isNaN(item)) {
//       sum += item;
//     }
//   }
//   return sum;
// }
// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
// Task N

// function palindromCheck(str: string): boolean {
//   const cleaned: string = str.toLowerCase().replace(/[^a-z0-9]/g, "");
//   return cleaned === cleaned.split("").reverse().join("");
// }

// console.log(palindromCheck("Dad"));                        
// console.log(palindromCheck("A man a plan a canal Panama")); 

// Task M

// Array ichidagi har bir raqam uchun raqamning o'zi va uning kvadratidan tashkil topgan object hosil qilib qaytarsin.

// Masalan: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, ...]
// */
// interface SquareNumber {
//   number: number;
//   square: number;
// }

// function getSquareNumbers(numbers: number[]): SquareNumber[] {
//   return numbers.map((num: number) => ({
//     number: num,
//     square: num * num,
//   }));
// }

// console.log(getSquareNumbers([1, 2, 3]));



/* 
TASK L
*/


// function reverseSentence(str: string): string {
//   return str
//     .split(" ")
//     .map((word: string) => word.split("").reverse().join(""))
//     .join(" ");
// }


// console.log(reverseSentence("we like coding!")); 