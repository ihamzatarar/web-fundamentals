export default function CarCard({ car }) {
  return (
    <li className="card">
      <h3>{car.make} {car.model}</h3>
      <p>{car.year}</p>
      <p>PKR {car.price.toLocaleString()}</p>
    </li>
  )
}
