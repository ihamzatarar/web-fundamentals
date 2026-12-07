// Predict the output before running: node event-loop.js

console.log("A")

setTimeout(() => console.log("B"), 0)

Promise.resolve()
  .then(() => {
    console.log("C")
    throw new Error("D")
  })
  .then(() => console.log("skipped"))
  .catch(error => console.log("caught", error.message))
  .finally(() => console.log("E"))

async function loadCars() {
  console.log("F")
  try {
    await Promise.reject(new Error("G"))
    console.log("skipped too")
  } catch (error) {
    console.log("caught", error.message)
  }
  console.log("H")
}
loadCars()

queueMicrotask(() => console.log("I"))

console.log("J")
