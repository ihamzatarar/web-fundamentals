//part1

//1.
typeof null // "object"

//2.
"5" + 1 // "51"

//3.
"5" - 1; // 4

//4.
[] == false // true

//5.
null == undefined // true
null === undefined // false

//6.
NaN === NaN; // false

//7.
[1, 2] === [1, 2] // false

//8.
Boolean("0") // true
Boolean([]) // true

//9.
0 || "x" // "x"
0 ?? "x" // 0

//10.
console.log(a)
var a = 1 // undefined

//11.
// console.log(b)
// let b = 1 // ReferenceError

//12.
hi()
function hi() { console.log("hi") } // "hi"

//13.
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)) // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j)) // 0 1 2

//14.
const o = { n: "A", f() { return this.n } }
const p = { n: "B", f: o.f }
p.f() // "B"

//15.
const g = o.f
// g() // TypeError

//part2

function debounce() {
  let timer
  return query => {
    clearTimeout(timer)
    timer = setTimeout(() => console.log("search", query), 300)
  }
}
const search = debounce()

search("t")
search("to")
search("toy")

//part3

const cars = [
  { make: "Toyota", price: 4_500_000, km: 62_000 },
  { make: "Honda", price: 6_800_000, km: 35_000 },
  { make: "Suzuki", price: 2_300_000, km: 91_000 },
]

const carsByMake = Object.groupBy(cars, car => car.make)
const totalPrice = cars.reduce((sum, car) => sum + car.price, 0)
const topFiveByKm = cars.toSorted((a, b) => b.km - a.km).slice(0, 5)