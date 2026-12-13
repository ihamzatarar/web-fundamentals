import { useState } from "react"
import { cars as initialCars } from "./cars.js"
import AddCarForm from "./AddCarForm.jsx"

export default function App() {
  const [cars, setCars] = useState(initialCars)
  const [favourites, setFavourites] = useState([])
  const [sort, setSort] = useState("asc")

  // computed, not state: it can always be worked out from cars + sort
  const sortedCars = cars.toSorted((a, b) => sort === "asc" ? a.price - b.price : b.price - a.price)

  function toggleFavourite(id) {
    setFavourites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id])
  }

  return (
    <main>
      <h1>Carforce</h1>

      <AddCarForm onAdd={car => setCars(c => [...c, car])} />

      <label>
        Sort by price{" "}
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="asc">Low to high</option>
          <option value="desc">High to low</option>
        </select>
      </label>

      <ul>
        {sortedCars.map(car => (
          <li key={car.id}>
            {car.make} {car.model} ({car.year}), PKR {car.price.toLocaleString()}{" "}
            <button aria-pressed={favourites.includes(car.id)} onClick={() => toggleFavourite(car.id)}>
              {favourites.includes(car.id) ? "♥" : "♡"}
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
