import { Link, useSearchParams } from "react-router-dom"
import { useDebounce, useFetch } from "./hooks.js"
import { useT } from "./contexts.jsx"

export default function CarList() {
  const t = useT()
  const [searchParams, setSearchParams] = useSearchParams()
  const make = searchParams.get("make") ?? ""
  const sort = searchParams.get("sort") ?? "asc"
  const debouncedMake = useDebounce(make, 300)
  const { data: cars, status } = useFetch(`/cars?make=${encodeURIComponent(debouncedMake)}`)

  const sortedCars = (cars ?? []).toSorted((a, b) => sort === "asc" ? a.price - b.price : b.price - a.price)

  function updateFilter(name, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(name, value)
    else next.delete(name)
    setSearchParams(next, { replace: true })
  }

  return (
    <>
      <h1>{t("cars")}</h1>
      <input placeholder={t("make")} value={make} onChange={e => updateFilter("make", e.target.value)} />
      <select value={sort} onChange={e => updateFilter("sort", e.target.value)}>
        <option value="asc">Price: low to high</option>
        <option value="desc">Price: high to low</option>
      </select>
      {status === "error" && <p role="alert">Could not load cars.</p>}
      {status === "success" && sortedCars.length === 0 && <p>No cars found.</p>}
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
