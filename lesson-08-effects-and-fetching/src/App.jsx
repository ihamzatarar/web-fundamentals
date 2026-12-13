import { useEffect, useState } from "react"
import axios from "axios"
import { api } from "./api.js"

export default function App() {
  const [make, setMake] = useState("")
  const [cars, setCars] = useState([])
  const [status, setStatus] = useState("loading")

  useEffect(() => {
    const controller = new AbortController()
    setStatus("loading")

    api.get("/cars", { params: { make }, signal: controller.signal })
      .then(response => {
        setCars(response.data)
        setStatus("success")
      })
      .catch(error => {
        if (!axios.isCancel(error)) setStatus("error")
      })

    // a newer search cancels the older request, so a slow old answer can't win
    return () => controller.abort()
  }, [make])

  return (
    <main>
      <h1>Carforce</h1>
      <input placeholder="Make, e.g. Toyota" value={make} onChange={e => setMake(e.target.value)} />

      {status === "loading" && <p role="status">Loading…</p>}
      {status === "error" && <p role="alert">Could not load cars.</p>}
      {status === "success" && cars.length === 0 && <p>No cars found.</p>}
      {status === "success" && cars.length > 0 && (
        <ul>
          {cars.map(car => <li key={car.id}>{car.make} {car.model} ({car.year}), PKR {car.price.toLocaleString()}</li>)}
        </ul>
      )}
    </main>
  )
}
