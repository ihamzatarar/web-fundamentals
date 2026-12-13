import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, Link, Navigate, Outlet, RouterProvider } from "react-router-dom"
import CarList from "./CarList.jsx"
import CarShow from "./CarShow.jsx"
import CarForm from "./CarForm.jsx"

function Layout() {
  return (
    <>
      <nav>
        <Link to="/cars">Cars</Link> · <Link to="/cars/new">Add car</Link>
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
    errorElement: <p>Page not found. <a href="/cars">Back to cars</a></p>,
    children: [
      { index: true, element: <Navigate to="/cars" replace /> },
      { path: "cars", element: <CarList /> },
      { path: "cars/new", element: <CarForm /> },
      { path: "cars/:id", element: <CarShow /> },
      { path: "cars/:id/edit", element: <CarForm /> },
    ],
  },
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
