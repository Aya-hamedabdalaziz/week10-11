//a1

let start = new Date("2004-7-4"); 
   let now=new Date();

 let dif=now-start

 console.log(`  ${dif/1000}sec`)

  console.log(`  ${dif/1000/60}min`)
 console.log(`  ${dif/1000/60/60}hours`)

  console.log(`  ${dif/1000/60/60/24} days`)

   console.log(`  ${dif/1000/60/60/24/365}year`)


   //a2
let tenYears = new Date("1980-01-01T00:00:01");
   console.log(tenYears)

 
   //a3

let lastDayPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0);

console.log(lastDayPrevMonth);
console.log(`Previous month is ${lastDayPrevMonth.toLocaleString('en-US', { month: 'long' })} and last day is ${lastDayPrevMonth.getDate()}`);


//a4
 let birth=new Date ("2004-4-7")
  let birth2=new Date ("2004/4/7")
  let birth3=new Date ("2004 4 7")


console.log(birth)
console.log(birth2)
console.log(birth3

)

//a5


let start2 = performance.now();

console.log(`${start2} `);

for (let i = 1; i <= 2000; i++) {
  console.log(i);
}

let end = performance.now();
const duration = end - start2;

const timeTaken = Math.floor(duration);

console.log(`${timeTaken} `);

//a6
function* gen() {
  let value = 14;
  let step = 140;

  while (true) {
    yield value;
    step += 200;
    value += step;
  }
}

let generator1 = gen();

console.log(generator1.next()); // {value: 14, done: false}
console.log(generator1.next()); // {value: 154, done: false}
console.log(generator1.next()); // {value: 494, done: false}
console.log(generator1.next()); // {value: 1034, done: false}


//a7
function* genNumbers() {
  yield* [1, 2, 2, 2, 3, 4, 5];
}
function* genLetters() {
  yield* ["A", "B", "B", "B", "C", "D"];
}



function* genAll() {
    let last;
for (let value of genNumbers()) {
    if (value !== last) {
      yield value;
      last = value;
    }}

 for (let value of genLetters()) {
    if (value !== last) {
      yield value;
      last = value;
    }}

}
let generator = genAll();

console.log(generator.next()); // {value: 1, done: false}
console.log(generator.next()); // {value: 2, done: false}
console.log(generator.next()); // {value: 3, done: false}
console.log(generator.next()); // {value: 4, done: false}
console.log(generator.next()); // {value: 5, done: false}
console.log(generator.next()); // {value: "A", done: false}
console.log(generator.next()); // {value: "B", done: false}
console.log(generator.next()); // {value: "C", done: false}
console.log(generator.next()); // {value: "D", done: false}


//a8

import calc from "./mod-one.js"

import *  as  modOne  from "./mod-two.js"

console.log(calc(modOne.numOne, modOne.numTwo, modOne.numThree)); // 60