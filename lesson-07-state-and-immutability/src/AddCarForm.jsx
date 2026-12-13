import { useRef, useState } from "react"

const emptyForm = { make: "", model: "", year: "", price: "" }

export default function AddCarForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState("")
  const makeInputRef = useRef(null)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const year = Number(form.year)
    const price = Number(form.price)

    if (!form.make.trim() || !form.model.trim()) {
      setError("Make and model are required")
      return
    }
    if (year < 1950 || year > 2026) {
      setError("Year must be between 1950 and 2026")
      return
    }
    if (!(price > 0)) {
      setError("Price must be more than 0")
      return
    }

    onAdd({ id: crypto.randomUUID(), make: form.make.trim(), model: form.model.trim(), year, price })
    setForm(emptyForm)
    setError("")
    makeInputRef.current.focus()
  }

  return (
    <form onSubmit={handleSubmit}>
      <input ref={makeInputRef} name="make" placeholder="Make" value={form.make} onChange={handleChange} />
      <input name="model" placeholder="Model" value={form.model} onChange={handleChange} />
      <input name="year" type="number" placeholder="Year" value={form.year} onChange={handleChange} />
      <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} />
      <button>Add car</button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}
