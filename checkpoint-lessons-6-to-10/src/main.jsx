import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import DealerList from "./DealerList.jsx"
import DealerShow from "./DealerShow.jsx"
import DealerForm from "./DealerForm.jsx"

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/dealers" replace /> },
  {
    path: "/dealers",
    element: <DealerList />,
    errorElement: <p>Page not found. <a href="/dealers">Back to dealers</a></p>,
    children: [
      { index: true, element: <p>Select a dealer.</p> },
      { path: ":id", element: <DealerShow /> },
      { path: ":id/edit", element: <DealerForm /> },
    ],
  },
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
