const makes = ["Toyota", "Honda", "Suzuki"]

const cars = []
for (let i = 1; i <= 100; i++) {
  cars.push({ id: i, make: makes[i % 3], price: i * 100_000 })
}

let favourites = JSON.parse(localStorage.getItem("favourites")) ?? []
let matching = cars
let shown = 0
const PAGE_SIZE = 20

const form = document.querySelector(".filter")
const grid = document.querySelector(".cards")
const sentinel = document.querySelector(".sentinel")

function createCard(car) {
  const card = document.createElement("li")
  card.className = "card"
  card.textContent = `${car.make} #${car.id} PKR ${car.price}`

  const button = document.createElement("button")
  button.className = "fav"
  button.dataset.id = car.id
  button.textContent = "♥ Favourite"
  button.setAttribute("aria-pressed", favourites.includes(car.id))

  card.append(button)
  return card
}

function showMore() {
  const nextCars = matching.slice(shown, shown + PAGE_SIZE)
  for (const car of nextCars) {
    grid.append(createCard(car))
  }
  shown += nextCars.length

  const allShown = shown === matching.length
  if (allShown) observer.disconnect()
}

function render() {
  const make = form.elements.make.value
  matching = make ? cars.filter(car => car.make === make) : cars
  shown = 0
  grid.replaceChildren()
  observer.observe(sentinel)
  showMore()
}

const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) showMore()
}, { rootMargin: "200px" })

form.addEventListener("input", render)
form.addEventListener("submit", event => event.preventDefault())

grid.addEventListener("click", event => {
  const button = event.target.closest(".fav")
  if (!button) return

  const id = Number(button.dataset.id)
  if (favourites.includes(id)) {
    favourites = favourites.filter(favId => favId !== id)
  } else {
    favourites.push(id)
  }

  button.setAttribute("aria-pressed", favourites.includes(id))
  localStorage.setItem("favourites", JSON.stringify(favourites))
})

render()
