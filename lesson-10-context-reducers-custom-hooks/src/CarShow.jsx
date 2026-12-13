import { Link, useParams } from "react-router-dom"
import { useFetch } from "./hooks.js"

export default function CarShow() {
  const { id } = useParams()
  const { data: car, status, error } = useFetch(`/cars/${id}`)

  if (status === "error") return <p>{error.response?.status === 404 ? "Car not found." : "Could not load the car."}</p>
  if (status === "loading") return <p>Loading…</p>

  return (
    <>
      <h1>{car.make} {car.model}</h1>
      <p>{car.year} · PKR {car.price.toLocaleString()} · VIN {car.vin}</p>
      <Link to={`/cars/${id}/edit`}>Edit</Link>
    </>
  )
}
