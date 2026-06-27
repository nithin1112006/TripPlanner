import { useState, useCallback } from 'react';
import { Summary } from '../components/Summary';
import { TripList } from '../components/TripList';
import { SearchBar } from '../../search/components/SearchBar';
import { FilterDropdown } from '../../search/components/FilterDropdown';

export function DashboardPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');

  const handleSearchChange = useCallback((value: string) => setSearch(value), []);
  const handleFilterChange = useCallback((value: string) => setFilter(value), []);

  return (
    <>
      <Summary />
      <section className="search-section" aria-label="Search and filter trips">
        <h2>Trips</h2>
        <div className="search-controls">
          <SearchBar value={search} onChange={handleSearchChange} />
          <FilterDropdown value={filter} onChange={handleFilterChange} />
        </div>
      </section>
      <TripList search={search} filter={filter} />
    </>
  );
}
