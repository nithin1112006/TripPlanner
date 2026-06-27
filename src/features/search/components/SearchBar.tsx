interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <label htmlFor="search-destination" className="visually-hidden">Search by destination</label>
      <input
        id="search-destination"
        type="search"
        placeholder="Search by destination..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
