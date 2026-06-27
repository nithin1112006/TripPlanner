import { travelTypes } from '../../trips/types/trip';

interface FilterDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

export function FilterDropdown({ value, onChange }: FilterDropdownProps) {
  return (
    <div className="filter-dropdown">
      <label htmlFor="filter-travel-type" className="visually-hidden">Filter by travel type</label>
      <select id="filter-travel-type" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All Types</option>
        {travelTypes.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
    </div>
  );
}
