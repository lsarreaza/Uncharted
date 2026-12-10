
import { useState, useEffect } from 'react';
import CountryCard from '../components/CountryCard.jsx';

function Explore({user}) {
    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState('');
    const [region, setRegion] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Retrieve countries from the backend
    useEffect(() => {
        async function fetchCountries() {
            try {
                const response = await fetch('/api/countries');

                if (!response.ok) {
                    throw new Error('Failed to retrieve countries');
                }

                const data = await response.json();
                setCountries(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchCountries();
    }, []);

    // Filter countries by name and region
    const filteredCountries = countries.filter(country => {
        const matchesSearch = country.name.toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesRegion = region === 'All' ||
            country.region === region;

        return matchesSearch && matchesRegion;
    });

    return (
        <>
            <section className="hero">
                <h2>The world is yours to discover.</h2>

                <p>
                    Explore new countries, discover different cultures,
                    and create your personal travel bucket list.
                </p>
            </section>

            <section className="page-content">
                <h2>Explore the World</h2>

                <div className="country-filters">
                    <div className="filter-group">
                        <label htmlFor="country-search">
                            Search countries
                        </label>

                        <input
                            id="country-search"
                            type="search"
                            placeholder="Search by country name..."
                            value={search}
                            onChange={event => setSearch(event.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <label htmlFor="region-filter">
                            Filter by region
                        </label>

                        <select
                            id="region-filter"
                            value={region}
                            onChange={event => setRegion(event.target.value)}
                        >
                            <option value="All">All regions</option>
                            <option value="Africa">Africa</option>
                            <option value="Americas">Americas</option>
                            <option value="Asia">Asia</option>
                            <option value="Europe">Europe</option>
                            <option value="Oceania">Oceania</option>
                            <option value="Antarctic">Antarctic</option>
                        </select>
                    </div>
                </div>

                {loading && <p role="status">Loading countries...</p>}

                {error && <p className="error-message" role="alert">{error}</p>}

                {!loading && !error && (
                    <>
                        <p role="status">
                            {filteredCountries.length} countries found
                        </p>

                        {filteredCountries.length === 0 && (
                            <p>No countries match your search.</p>
                        )}

                        <div className="country-grid">
                            {filteredCountries.map(country => (
                                <CountryCard
                                    key={country.alpha3Code}
                                    country={country}
                                    user={user}
                                />
                            ))}
                        </div>
                    </>
                )}
            </section>
        </>
    );
}

export default Explore;
