import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, Link, Navigate, Outlet, RouterProvider } from "react-router-dom"
import { LangProvider, UserProvider, useCurrentUser, useLang, useT } from "./contexts.jsx"
import CarList from "./CarList.jsx"
import CarShow from "./CarShow.jsx"
import CarForm from "./CarForm.jsx"

function Layout() {
  const { user, logIn, logOut } = useCurrentUser()
  const { lang, dispatch } = useLang()
  const t = useT()

  return (
    <>
      <nav>
        <Link to="/cars">{t("cars")}</Link>
        {user && <> · <Link to="/cars/new">{t("addCar")}</Link></>}
        {" · "}
        {user
          ? <>{t("hi")}, {user.name} <button onClick={logOut}>{t("logOut")}</button></>
          : <button onClick={() => logIn({ name: "Ali" })}>{t("logIn")}</button>}
        {" "}
        <button onClick={() => dispatch({ type: "language_changed", lang: lang === "en" ? "ar" : "en" })}>{t("switchTo")}</button>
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
    <UserProvider>
      <LangProvider>
        <RouterProvider router={router} />
      </LangProvider>
    </UserProvider>
  </StrictMode>,
)
