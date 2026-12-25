// Task M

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

console.log(getSquareNumbers([1, 2, 3]));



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