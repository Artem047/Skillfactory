// Задание 6.6.1

const palindrom = "А роза упала на лапу Азора";
let isPalindrom = true;

for (let i = 0; i < Math.floor(palindrom.length / 2); i++) {
  if (
    palindrom[i].toLocaleLowerCase() ===
    palindrom[palindrom.length - 1 - i].toLocaleLowerCase()
  ) {
    isPalindrom;
    break;
  }
}
console.log(
  isPalindrom
    ? `Слово ${palindrom} является палиндромом`
    : `Слово ${palindrom} не является палиндромом`
);

// Задание 6.6.2
const arr = [
  1,
  2,
  3,
  1,
  5,
  4,
  2,
  3,
  5,
  "they",
  "don't",
  "know",
  "that",
  "we",
  "know",
  "that",
  "they",
  "know",
];
const newArr = Array.from(new Set(arr));
console.log(newArr);

// Задание 6.6.3
const number = prompt("Введите число: ");
let myArr = [];

for (let i = 0; i <= number; i++) {
  myArr.push(i);
}
console.log(myArr);

// Задание 6.6.4
let result = "";
for (let i = 0; i < 3; i++) {
  const row = i % 2 === 0 ? "x o x" : "o x o";
  result += row + "\n";
}
console.log(result);

// Задание 6.6.5

const obj = {
  some: "some",
  dom: "text",
  arr: [1, 2, 3, 4, 5],
  tom: "there",
};

const Arr = [];

for (let key in obj) {
  if (!Array.isArray(obj[key])) {
    Arr.push(obj[key]);
  } else {
    for (let value of obj[key]) {
      Arr.push(value);
    }
  }
}

console.log(Arr);
