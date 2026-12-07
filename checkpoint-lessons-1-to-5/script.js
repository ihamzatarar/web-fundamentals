let cars = []
let favourites = JSON.parse(localStorage.getItem("car-search-favourites")) ?? []

const form = document.querySelector(".filter")
const grid = document.querySelector(".cards")
const status = document.querySelector(".status")

function debounce(fn, ms) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}

function createCard(car) {
  const card = document.createElement("li")
  card.className = "card"

  const title = document.createElement("h3")
  title.textContent = `${car.make} ${car.model}`

  const details = document.createElement("p")
  details.textContent = `${car.year} · PKR ${car.price.toLocaleString()}`

  const button = document.createElement("button")
  button.className = "fav"
  button.dataset.id = car.id
  button.textContent = "♥ Favourite"
  button.setAttribute("aria-pressed", favourites.includes(car.id))

  card.append(title, details, button)
  return card
}

function render() {
  const make = form.elements.make.value.trim().toLowerCase()
  const sort = form.elements.sort.value

  const matching = cars.filter(car => car.make.toLowerCase().includes(make))
  const sorted = matching.toSorted((a, b) =>
    sort === "price-asc" ? a.price - b.price : b.price - a.price
  )

  grid.replaceChildren(...sorted.map(createCard))
  status.textContent = sorted.length ? `${sorted.length} cars` : "No cars match"
}

async function loadCars() {
  status.textContent = "Loading…"
  try {
    const response = await fetch("cars.json")
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    cars = await response.json()
    render()
  } catch (error) {
    status.textContent = `Could not load cars: ${error.message}`
  }
}

form.elements.make.addEventListener("input", debounce(render, 300))
form.elements.sort.addEventListener("change", render)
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
  localStorage.setItem("car-search-favourites", JSON.stringify(favourites))
})

loadCars()
