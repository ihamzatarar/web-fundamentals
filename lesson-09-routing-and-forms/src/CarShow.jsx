import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { api } from "./api.js"

export default function CarShow() {
  const { id } = useParams()
  const [car, setCar] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    api.get(`/cars/${id}`, { signal: controller.signal })
      .then(response => setCar(response.data))
      .catch(error => { if (error.response?.status === 404) setNotFound(true) })
    return () => controller.abort()
  }, [id])

  if (notFound) return <p>Car not found.</p>
  if (!car) return <p>Loading…</p>

  return (
    <>
      <h1>{car.make} {car.model}</h1>
      <p>{car.year} · PKR {car.price.toLocaleString()} · VIN {car.vin}</p>
      <Link to={`/cars/${id}/edit`}>Edit</Link>
    </>
  )
}
