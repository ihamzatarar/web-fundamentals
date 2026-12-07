import CarCard from "./CarCard.jsx"

export default function CarList({ cars }) {
  if (cars.length === 0) return <p>No cars match</p>

  return (
    <ul className="cards">
      {cars.map(car => <CarCard key={car.id} car={car} />)}
    </ul>
  )
}
