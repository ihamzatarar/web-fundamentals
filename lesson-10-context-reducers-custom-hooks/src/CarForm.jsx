import { useNavigate, useParams } from "react-router-dom"
import { ErrorMessage, Field, Form, Formik } from "formik"
import * as Yup from "yup"
import { api } from "./api.js"
import { useFetch } from "./hooks.js"

const emptyCar = { make: "", model: "", year: "", price: "", vin: "" }

// mirrors the Rails validations; Rails still checks everything (and VIN uniqueness)
const carSchema = Yup.object({
  make: Yup.string().required("Required"),
  model: Yup.string().required("Required"),
  year: Yup.number().typeError("Must be a number").integer().min(1950).max(2026).required("Required"),
  price: Yup.number().typeError("Must be a number").positive("Must be more than 0").required("Required"),
  vin: Yup.string().length(17, "Must be 17 characters").required("Required"),
})

export default function CarForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: savedCar } = useFetch(id ? `/cars/${id}` : null)

  async function handleSubmit(values, { setErrors }) {
    const carParams = { ...values, year: Number(values.year), price: Number(values.price) }
    try {
      const response = id
        ? await api.patch(`/cars/${id}`, { car: carParams })
        : await api.post("/cars", { car: carParams })
      navigate(`/cars/${response.data.id}`)
    } catch (error) {
      if (error.response?.status !== 422) throw error
      // Rails: { errors: { vin: ["has already been taken"] } } → Formik: { vin: "has already been taken" }
      const railsErrors = error.response.data.errors
      setErrors(Object.fromEntries(Object.entries(railsErrors).map(([field, messages]) => [field, messages.join(", ")])))
    }
  }

  if (id && !savedCar) return <p>Loading…</p>

  const initialValues = id
    ? { make: savedCar.make, model: savedCar.model, year: savedCar.year, price: savedCar.price, vin: savedCar.vin }
    : emptyCar

  return (
    <>
      <h1>{id ? "Edit car" : "Add car"}</h1>
      <Formik initialValues={initialValues} validationSchema={carSchema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form>
            {Object.keys(emptyCar).map(name => (
              <p key={name}>
                <label htmlFor={name}>{name}</label>{" "}
                <Field id={name} name={name} />{" "}
                <ErrorMessage name={name} component="span" role="alert" />
              </p>
            ))}
            <button type="submit" disabled={isSubmitting}>Save</button>
          </Form>
        )}
      </Formik>
    </>
  )
}
