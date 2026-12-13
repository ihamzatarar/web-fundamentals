import { useState } from "react"
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom"
import { api } from "./api.js"
import { useFetch } from "./useFetch.js"

export default function DealerShow() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { reloadDealers } = useOutletContext()
  const { data: dealer, status, error } = useFetch(`/dealers/${id}`)
  const [deleteStatus, setDeleteStatus] = useState("idle")

  async function handleDelete() {
    if (!confirm(`Delete ${dealer.name}?`)) return
    setDeleteStatus("deleting")
    try {
      await api.delete(`/dealers/${id}`)
      reloadDealers()
      navigate("/dealers")
    } catch {
      setDeleteStatus("error")
    }
  }

  if (status === "loading") return <p role="status">Loading…</p>
  if (status === "error") return <p role="alert">{error.response?.status === 404 ? "Dealer not found." : "Could not load the dealer."}</p>

  return (
    <article>
      <h2>{dealer.name}</h2>
      <p>{dealer.city} · {dealer.phone} · {dealer.email}</p>
      <Link to={`/dealers/${id}/edit`}>Edit</Link>{" "}
      <button onClick={handleDelete} disabled={deleteStatus === "deleting"}>
        {deleteStatus === "deleting" ? "Deleting…" : "Delete"}
      </button>
      {deleteStatus === "error" && <p role="alert">Could not delete the dealer.</p>}
    </article>
  )
}
