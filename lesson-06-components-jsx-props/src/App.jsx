import { useState } from "react"
import { cars } from "./cars.js"
import MakeFilter from "./MakeFilter.jsx"
import CarList from "./CarList.jsx"

export default function App() {
  const [make, setMake] = useState("")
  const shownCars = make ? cars.filter(car => car.make === make) : cars

  return (
    <>
      <header>
        <h1>Carforce</h1>
      </header>
      <main>
        <MakeFilter value={make} onChange={setMake} />
        <h2>Available Cars ({shownCars.length})</h2>
        <CarList cars={shownCars} />
      </main>
    </>
  )
}
