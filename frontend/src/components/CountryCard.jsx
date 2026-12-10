
function CountryCard({ country }) {
    return (
        <article className="country-card">
            <img
                className="country-flag"
                src={country.flags?.png || country.flags?.svg}
                alt={`Flag of ${country.name}`}
                loading="lazy"
            />

            <div className="country-info">
                <h3>{country.name}</h3>

                <p>
                    <strong>Capital:</strong> {country.capital || 'N/A'}
                </p>

                <p>
                    <strong>Region:</strong> {country.region || 'N/A'}
                </p>

                <p>
                    <strong>Population:</strong> {country.population?.toLocaleString() ?? 'N/A'}
                </p>

                <p>
                    <strong>Languages:</strong> {
                        country.languages?.map(language => language.name).join(', ') || 'N/A'
                    }
                </p>

                <p>
                    <strong>Currency:</strong> {
                        country.currencies?.map(currency => currency.name).join(', ') || 'N/A'
                    }
                </p>
            </div>
        </article>
    );
}

export default CountryCard;
