export default function MakeFilter({ value, onChange }) {
  return (
    <div className="filter">
      <label htmlFor="make">Make</label>
      <select id="make" value={value} onChange={event => onChange(event.target.value)}>
        <option value="">Any make</option>
        <option>Toyota</option>
        <option>Honda</option>
        <option>Suzuki</option>
        <option>Kia</option>
      </select>
    </div>
  )
}
