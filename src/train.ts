// Task M
/* TASK M

Array ichidagi har bir raqam uchun raqamning o'zi va uning kvadratidan tashkil topgan object hosil qilib qaytarsin.

Masalan: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, ...]
*/
interface SquareNumber {
  number: number;
  square: number;
}

function getSquareNumbers(numbers: number[]): SquareNumber[] {
  return numbers.map((num: number) => ({
    number: num,
    square: num * num,
  }));
}

// Sinab ko'rish:
console.log(getSquareNumbers([1, 2, 3]));
// Natija: [ { number: 1, square: 1 }, { number: 2, square: 4 }, { number: 3, square: 9 } ]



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