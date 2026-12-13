import { useState } from "react"
import { useNavigate, useOutletContext, useParams } from "react-router-dom"
import { ErrorMessage, Field, Form, Formik } from "formik"
import * as Yup from "yup"
import { api } from "./api.js"
import { useFetch } from "./useFetch.js"

const fields = ["name", "city", "phone", "email"]

// mirrors the Rails validations; only Rails can check that the name is unique
const dealerSchema = Yup.object({
  name: Yup.string().required("Required"),
  city: Yup.string().required("Required"),
  phone: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
})

export default function DealerForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { reloadDealers } = useOutletContext()
  const { data: dealer, status } = useFetch(`/dealers/${id}`)
  const [saveError, setSaveError] = useState(false)

  async function handleSubmit(values, { setErrors }) {
    setSaveError(false)
    try {
      await api.patch(`/dealers/${id}`, { dealer: values })
      reloadDealers()
      navigate(`/dealers/${id}`)
    } catch (error) {
      if (error.response?.status !== 422) {
        setSaveError(true)
        return
      }
      // Rails: { errors: { name: ["has already been taken"] } } → Formik: { name: "has already been taken" }
      const railsErrors = error.response.data.errors
      setErrors(Object.fromEntries(Object.entries(railsErrors).map(([field, messages]) => [field, messages.join(", ")])))
    }
  }

  if (status === "loading") return <p role="status">Loading…</p>
  if (status === "error") return <p role="alert">Could not load the dealer.</p>

  const initialValues = { name: dealer.name, city: dealer.city, phone: dealer.phone, email: dealer.email }

  return (
    <Formik initialValues={initialValues} validationSchema={dealerSchema} onSubmit={handleSubmit}>
      {({ isSubmitting }) => (
        <Form>
          <h2>Edit {dealer.name}</h2>
          {fields.map(name => (
            <p key={name}>
              <label htmlFor={name}>{name}</label>{" "}
              <Field id={name} name={name} />{" "}
              <ErrorMessage name={name} component="span" role="alert" />
            </p>
          ))}
          <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving…" : "Save"}</button>
          {saveError && <p role="alert">Could not save. Try again.</p>}
        </Form>
      )}
    </Formik>
  )
}
