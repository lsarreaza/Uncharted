
import { useState } from 'react';

function CountryCard({ country, user }) {
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Save country to the user's destinations
    async function saveDestination() {
        setSaving(true);
        setMessage('');
        setError('');

        try {
            const response = await fetch('/api/destinations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    country_code: country.alpha3Code,
                    country_name: country.name,
                    flag_url: country.flags?.png || country.flags?.svg || null,
                    status: 'want_to_visit',
                    notes: ''
                })
            });

            if (response.status === 401) {
                throw new Error('Please sign in with GitHub to save destinations.');
            }

            if (response.status === 409) {
                setMessage('This country is already saved.');
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to save destination');
            }

            setMessage('Destination saved successfully!');

        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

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


                {user ? (
                    <>
                        <button
                            type="button"
                            className="primary-button save-button"
                            onClick={saveDestination}
                            disabled={saving}
                        >
                            {saving ? 'Saving...' : 'Save Destination'}
                        </button>

                        {message && (
                            <p className="success-message" role="status">
                                {message}
                            </p>
                        )}

                        {error && (
                            <p className="error-message" role="alert">
                                {error}
                            </p>
                        )}
                    </>
                ) : (
                    <p className="sign-in-message">
                        Sign in to save destinations.
                    </p>
                )}

            </div>
        </article>
    );
}

export default CountryCard;
