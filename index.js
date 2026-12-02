const testPoints = Number(prompt('Вкажіть скільки балів ви отримали за тест'))

// if (testPoints > 60) {
//   console.log("Passed")
// } else {
//   console.log("Failed")
// }
testPoints > 60 ? console.log('Passed') : console.log('Failed');

const choice = Number(prompt('Оберіть номер напою: 1-4'));

switch (choice) {
  case 1:
    alert('Coffee');
    break;
  case 2:
    alert('Tea');
    break;
  case 3:
    alert('Juice');
    break;
  case 4:
    alert('Water');
    break;
  default:
    alert('Unknown drink');
}

const a = Number(prompt('Введіть перше число'));
const b = Number(prompt('Введіть друге число'));
const c = Number(prompt('Введіть третє число'));
let max;

if (a >= b && a >= c) {
  max = a;
} else if (b >= a && b >= c) {
  max = b;
} else {
  max = c;
}
alert(`Найбільше число: ${max}`);

let sum = 0;

for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log(sum);

const number = Number(prompt('Введіть число'));

for (let i = 1; i <= 10; i++) {
  console.log(`${number} x ${i} = ${number * i}`);
}

const word = 'banana';
let count = 0;

for (let i = 0; i < word.length; i++) {
  if (word[i] === 'a') {
    count++;
  }
}
console.log(count);

function calculatePrice(price, quantity) {
  const total = price * quantity;
  console.log(`Ціна: ${price}, кількість: ${quantity}, загальна вартість: ${total}`);
}

calculatePrice(100, 3);
calculatePrice(25.5, 4);
calculatePrice(999, 1);