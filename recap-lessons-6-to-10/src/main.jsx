// Recap of Lessons 6–10 in one file. Every concept is tagged "L<n> ·" where it's used,
// and the home page (/) lists them all with where to see each one in the app.
//
// Run: the Rails API (cd lesson-08-effects-and-fetching/api && bin/rails s)
//      then: npx vite recap-lessons-6-to-10
import { createContext, StrictMode, useContext, useEffect, useReducer, useRef, useState } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, Link, NavLink, Outlet, RouterProvider, useNavigate, useParams, useSearchParams } from "react-router-dom"
import axios from "axios"
import { ErrorMessage, Field, Form, Formik } from "formik"
import * as Yup from "yup"

// L8 · one axios instance, config in one place. VITE_ values end up in the browser bundle: nothing secret
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: 5000 })

// ─── Custom hooks (L10) ─────────────────────────────────────────────────────────────

// L10 · a custom hook shares logic, not state: two components calling it make two separate requests
// L8 · an Effect syncs with something outside React (the network) after the screen updates
function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: null })
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    api.get(url, { signal: controller.signal })
      .then(response => setResult({ url, data: response.data, error: null }))
      .catch(error => {
        if (!axios.isCancel(error)) setResult({ url, data: null, error })
      })
    // L8 · cleanup runs before the next run and on unmount: aborting the old request means a slow
    // response for the previous URL can never overwrite the current one (the race condition)
    return () => controller.abort()
  }, [url, reloadCount]) // L8 · dependencies: re-run whenever one of these changes

  // L7 · derived, not stored: status is computed during render from state we already have
  const isCurrent = result.url === url
  const status = !isCurrent ? "loading" : result.error ? "error" : "success"

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    status,
    // L7 · updater function: works from the latest value, not this render's snapshot
    reload: () => setReloadCount(count => count + 1),
  }
}

// L10 · wraps an Effect in a hook named after its purpose; a new keystroke cancels the old timer
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

// ─── Favourites: Context + reducer (L10) ────────────────────────────────────────────

// L10 · useReducer: handlers say *what happened* (an action), one pure function decides *how* state changes
// L7 · immutability: always return a new array, never push or splice the old one
function favouritesReducer(favouriteIds, action) {
  switch (action.type) {
    case "toggled": {
      return favouriteIds.includes(action.id)
        ? favouriteIds.filter(id => id !== action.id)
        : [...favouriteIds, action.id]
    }
    case "cleared": {
      return []
    }
    default: {
      throw Error("Unknown action: " + action.type)
    }
  }
}

// L10 · Context hands a value to every component below the provider, without passing props through each level
const FavouritesContext = createContext(null)

// L10 · provider with children: whatever is passed as children doesn't re-render when favourites change,
// only the components that call useFavourites() do
function FavouritesProvider({ children }) {
  const [favouriteIds, dispatch] = useReducer(favouritesReducer, [])
  return <FavouritesContext value={{ favouriteIds, dispatch }}>{children}</FavouritesContext>
}

// L10 · a custom hook over a context
function useFavourites() {
  return useContext(FavouritesContext)
}

// ─── Small components (L6) ──────────────────────────────────────────────────────────

// L6 · a component is a function: props in, JSX out. `children` is whatever sits between the tags
function Card({ title, children }) {
  return (
    <section style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12, marginBlock: 12 }}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

// L6 · props are read-only; the parent passes data *and* a function to call back
function CarRow({ car, isFavourite, onToggle }) {
  return (
    <li>
      <Link to={`/cars/${car.id}`}>{car.year} {car.make} {car.model}</Link>, PKR {car.price.toLocaleString()}{" "}
      {/* L6 · pass the function (onToggle), don't call it (onToggle()) */}
      <button onClick={onToggle} aria-pressed={isFavourite}>{isFavourite ? "♥" : "♡"}</button>
    </li>
  )
}

// L7 · controlled input: React owns the value (value comes from state, onChange sets it)
// L7 · lifting state up: the parent owns the value and passes it down with a handler
function SearchBox({ value, onChange }) {
  const inputRef = useRef(null) // L7 · a ref remembers something (here a DOM node) without re-rendering

  function clear() {
    onChange("")
    inputRef.current.focus()
  }

  return (
    <p>
      <input ref={inputRef} value={value} onChange={e => onChange(e.target.value)} placeholder="Search make" />{" "}
      <button onClick={clear}>Clear</button>
    </p>
  )
}

// ─── Pages ──────────────────────────────────────────────────────────────────────────

// L6 · the home page is data mapped to JSX: [concept, where to see it]
const concepts = [
  {
    lesson: "6 · Components, JSX, props",
    items: [
      ["A component is a function: props in, JSX out", "CarRow gets car, isFavourite and onToggle"],
      ["children = whatever sits between the tags", "Card wraps every page"],
      ["Conditional rendering; && needs a real boolean", "the ♥ count in the nav: with 0 favourites it shows nothing, not \"0\""],
      ["Lists need a stable key, never the index", "car list: key={car.id}"],
      ["Events: pass a function, don't call it", "the ♥ button: onClick={onToggle}"],
      ["Rendering must be pure; Strict Mode renders twice to catch it", "<StrictMode> at the bottom of the file"],
    ],
  },
  {
    lesson: "7 · State and immutability",
    items: [
      ["State = memory between renders + a re-render when it changes", "favourites, useFetch's result"],
      ["State is a snapshot; an updater (c => c + 1) uses the latest value", "useFetch's reload (the Retry button)"],
      ["Never change state in place: make a new array or object", "favouritesReducer, cars.toSorted() (not sort)"],
      ["Compute what you can, don't store it", "sortedCars, useFetch's status"],
      ["Controlled input: value from state + onChange", "SearchBox"],
      ["Lift state up: the parent owns it and passes value + handler down", "CarList → SearchBox"],
      ["useRef: remember a DOM node without re-rendering", "Clear focuses the search box again"],
    ],
  },
  {
    lesson: "8 · Effects and fetching",
    items: [
      ["An Effect syncs with something outside React, after the screen updates", "useFetch, useDebounce"],
      ["Dependencies decide when it re-runs; cleanup runs before the next run", "[url, reloadCount] and controller.abort()"],
      ["Race condition: abort the old request", "click between two cars quickly: the wrong one never shows"],
      ["Every request shows loading, error, empty or the data", "the car list and the car page (stop Rails to see the error)"],
      ["One axios instance; VITE_ values are public", "api at the top of the file + .env"],
      ["You might not need an Effect: derive during render", "sortedCars, not an Effect that calls setSortedCars"],
      ["Strict Mode runs Effects setup → cleanup → setup in dev", "Network tab: the first request of each page is canceled"],
      ["CORS: the Rails API must allow this origin", "api/config/initializers/cors.rb"],
    ],
  },
  {
    lesson: "9 · Routing and forms",
    items: [
      ["Nested routes + <Outlet />", "Layout keeps the nav; the Outlet swaps the page"],
      ["Index route = what the Outlet shows at the parent's exact URL", "this page, at /"],
      ["Link / NavLink change the URL without reloading the page", "the nav (the active link is bold)"],
      ["useParams always gives strings", "Number(id) in CarShow"],
      ["Filters in the URL: shareable, survive a refresh, work with Back", "/cars?make=toyota&sort=desc"],
      ["Formik holds values, errors and touched; Yup is the schema", "the edit form (errors appear after you leave a field)"],
      ["Rails 422 → setErrors on the right fields", "edit a car and give it another car's VIN"],
      ["useNavigate: change page from code", "after saving the form"],
      ["SPA history fallback: refreshing any URL still works", "vite.config.js: appType \"spa\""],
      ["errorElement for unknown URLs", "/nope"],
    ],
  },
  {
    lesson: "10 · Context, reducers, custom hooks",
    items: [
      ["Context hands a value to a whole subtree", "favourites: read by the nav, the list and the car page"],
      ["Provider with children: the children don't re-render", "FavouritesProvider"],
      ["useReducer: dispatch actions to one pure reducer", "toggled and cleared"],
      ["Custom hooks share logic, not state", "useFetch, useDebounce, useFavourites"],
      ["useDebounce: one request after typing stops", "type in the car search, watch the Network tab"],
      ["Rules of hooks: top level, same order every render, before any early return", "CarShow"],
    ],
  },
]

function Concepts() {
  return (
    <>
      <h1>Lessons 6–10 recap</h1>
      {concepts.map(({ lesson, items }) => (
        <Card key={lesson} title={`Lesson ${lesson}`}>
          <ul>
            {items.map(([idea, where]) => <li key={idea}>{idea}: <i>{where}</i></li>)}
          </ul>
        </Card>
      ))}
    </>
  )
}

function CarList() {
  // L9 · filters live in the URL: shareable, survive a refresh, and Back works
  const [searchParams, setSearchParams] = useSearchParams()
  const make = searchParams.get("make") ?? ""
  const sort = searchParams.get("sort") ?? "asc"
  const debouncedMake = useDebounce(make) // L10 · one request after typing stops, not one per key
  const { data: cars, status, error } = useFetch(`/cars?make=${encodeURIComponent(debouncedMake)}`)
  const { favouriteIds, dispatch } = useFavourites()

  // L7 · derived during render; toSorted returns a new array (sort would change the fetched data in place)
  const sortedCars = (cars ?? []).toSorted((a, b) => sort === "asc" ? a.price - b.price : b.price - a.price)

  function updateFilter(name, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(name, value)
    else next.delete(name)
    setSearchParams(next, { replace: true }) // replace: typing shouldn't add one history entry per key
  }

  return (
    <Card title="Cars">
      <SearchBox value={make} onChange={value => updateFilter("make", value)} />
      <select value={sort} onChange={e => updateFilter("sort", e.target.value)}>
        <option value="asc">Price: low to high</option>
        <option value="desc">Price: high to low</option>
      </select>
      {/* L8 · the four states: loading, error, empty, success */}
      {status === "loading" && <p>Loading…</p>}
      {status === "error" && <p role="alert">Could not load cars: {error.message}</p>}
      {status === "success" && sortedCars.length === 0 && <p>No cars match "{debouncedMake}".</p>}
      <ul>
        {sortedCars.map(car => (
          // L6 · key = a stable id, so React tracks each car when the order changes (never the index)
          <CarRow
            key={car.id}
            car={car}
            isFavourite={favouriteIds.includes(car.id)}
            onToggle={() => dispatch({ type: "toggled", id: car.id })}
          />
        ))}
      </ul>
    </Card>
  )
}

function CarShow() {
  const { id } = useParams() // L9 · always a string: "42", not 42
  const { data: car, status, error, reload } = useFetch(`/cars/${id}`)
  const { favouriteIds, dispatch } = useFavourites()

  // L10 · rules of hooks: every hook above runs on every render, in the same order, before any early return.
  // A hook below one of these returns would be skipped on some renders and React would mix up its slots.
  if (status === "loading") return <p>Loading…</p>
  if (status === "error" && error.response?.status === 404) return <p>Car not found.</p>
  if (status === "error") return <p role="alert">Could not load the car. <button onClick={reload}>Retry</button></p>

  const carId = Number(id) // L9 · favourites hold numbers, the URL gives strings
  const isFavourite = favouriteIds.includes(carId)

  return (
    <Card title={`${car.year} ${car.make} ${car.model}`}>
      <p>PKR {car.price.toLocaleString()} · VIN {car.vin}</p>
      <button onClick={() => dispatch({ type: "toggled", id: carId })} aria-pressed={isFavourite}>
        {isFavourite ? "♥ Favourite" : "♡ Add to favourites"}
      </button>
      <p><Link to={`/cars/${id}/edit`}>Edit</Link> · <Link to="/cars">Back to cars</Link></p>
    </Card>
  )
}

// L9 · Yup schema ≈ Rails model validations. Rails still checks everything (and VIN uniqueness, which only it can)
const carSchema = Yup.object({
  make: Yup.string().required("Required"),
  model: Yup.string().required("Required"),
  year: Yup.number().typeError("Must be a number").integer().min(1950).max(2026).required("Required"),
  price: Yup.number().typeError("Must be a number").positive("Must be more than 0").required("Required"),
  vin: Yup.string().length(17, "Must be 17 characters").required("Required"),
})

const carFields = ["make", "model", "year", "price", "vin"]

function CarForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: car, status } = useFetch(`/cars/${id}`)

  async function handleSubmit(values, { setErrors }) {
    const carParams = { ...values, year: Number(values.year), price: Number(values.price) }
    try {
      await api.patch(`/cars/${id}`, { car: carParams })
      navigate(`/cars/${id}`) // L9 · change page from code, after the save
    } catch (error) {
      if (error.response?.status !== 422) throw error
      // L9 · Rails { errors: { vin: ["has already been taken"] } } → Formik { vin: "has already been taken" }
      const railsErrors = error.response.data.errors
      setErrors(Object.fromEntries(Object.entries(railsErrors).map(([field, messages]) => [field, messages.join(", ")])))
    }
  }

  if (status === "loading") return <p>Loading…</p>
  if (status === "error") return <p role="alert">Could not load the car.</p>

  const initialValues = { make: car.make, model: car.model, year: car.year, price: car.price, vin: car.vin }

  return (
    <Card title="Edit car">
      {/* L9 · Formik holds values, errors and touched; ErrorMessage shows an error only once the field is touched */}
      <Formik initialValues={initialValues} validationSchema={carSchema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form>
            {carFields.map(name => (
              <p key={name}>
                <label htmlFor={name}>{name}</label>{" "}
                <Field id={name} name={name} />{" "}
                <ErrorMessage name={name} component="span" role="alert" />
              </p>
            ))}
            <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving…" : "Save"}</button>{" "}
            <Link to={`/cars/${id}`}>Cancel</Link>
          </Form>
        )}
      </Formik>
    </Card>
  )
}

// ─── Layout, routes, root ───────────────────────────────────────────────────────────

const activeBold = ({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })

// L9 · layout route: the nav stays, <Outlet /> swaps the page (like a Rails layout + yield)
function Layout() {
  const { favouriteIds, dispatch } = useFavourites()

  return (
    <>
      <nav>
        {/* L9 · NavLink changes the URL without a reload and knows when it's active; <a href> reloads everything */}
        <NavLink to="/" end style={activeBold}>Concepts</NavLink> · <NavLink to="/cars" style={activeBold}>Cars</NavLink>
        {/* L6 · a real boolean before &&: {favouriteIds.length && …} would print "0" */}
        {favouriteIds.length > 0 && (
          <> · ♥ {favouriteIds.length} <button onClick={() => dispatch({ type: "cleared" })}>Clear favourites</button></>
        )}
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <p>Page not found. <a href="/">Back to the recap</a></p>, // L9 · unknown URLs land here
    children: [
      { index: true, element: <Concepts /> }, // L9 · index route: what the Outlet shows at exactly "/"
      { path: "cars", element: <CarList /> },
      { path: "cars/:id", element: <CarShow /> },
      { path: "cars/:id/edit", element: <CarForm /> },
    ],
  },
])

// L6/L8 · Strict Mode (dev only) renders twice and runs Effects setup → cleanup → setup,
// to expose impure rendering and missing cleanup
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FavouritesProvider>
      <RouterProvider router={router} />
    </FavouritesProvider>
  </StrictMode>,
)
