import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { api } from "./api.js"

export default function CarList() {
  // filters live in the URL, so they survive a refresh and can be shared
  const [searchParams, setSearchParams] = useSearchParams()
  const make = searchParams.get("make") ?? ""
  const sort = searchParams.get("sort") ?? "asc"
  const [cars, setCars] = useState([])

  useEffect(() => {
    const controller = new AbortController()
    api.get("/cars", { params: { make }, signal: controller.signal })
      .then(response => setCars(response.data))
      .catch(() => {})
    return () => controller.abort()
  }, [make])

  const sortedCars = cars.toSorted((a, b) => sort === "asc" ? a.price - b.price : b.price - a.price)

  function updateFilter(name, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(name, value)
    else next.delete(name)
    setSearchParams(next, { replace: true })
  }

  return (
    <>
      <h1>Cars</h1>
      <input placeholder="Make" value={make} onChange={e => updateFilter("make", e.target.value)} />
      <select value={sort} onChange={e => updateFilter("sort", e.target.value)}>
        <option value="asc">Price: low to high</option>
        <option value="desc">Price: high to low</option>
      </select>
      <ul>
        {sortedCars.map(car => (
          <li key={car.id}>
            <Link to={`/cars/${car.id}`}>{car.make} {car.model}</Link>, PKR {car.price.toLocaleString()}
          </li>
        ))}
      </ul>
    </>
  )
}
