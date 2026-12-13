import { NavLink, Outlet } from "react-router-dom"
import { useFetch } from "./useFetch.js"

export default function DealerList() {
  const { data: dealers, status, reload } = useFetch("/dealers")

  return (
    <main style={{ display: "flex", gap: "2rem" }}>
      <nav>
        <h1>Dealers</h1>
        {status === "loading" && <p role="status">Loading…</p>}
        {status === "error" && <p role="alert">Could not load dealers.</p>}
        {status === "success" && dealers.length === 0 && <p>No dealers yet.</p>}
        {status === "success" && (
          <ul>
            {dealers.map(dealer => (
              <li key={dealer.id}><NavLink to={`/dealers/${dealer.id}`}>{dealer.name}</NavLink></li>
            ))}
          </ul>
        )}
      </nav>
      <section>
        {/* children call reloadDealers after an edit or delete so this list stays fresh */}
        <Outlet context={{ reloadDealers: reload }} />
      </section>
    </main>
  )
}
