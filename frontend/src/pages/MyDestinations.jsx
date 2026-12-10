
import { useState, useEffect } from 'react';
import DestinationCard from '../components/DestinationCard.jsx';

function MyDestinations() {
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // GET: Retrieve saved destinations
    useEffect(() => {
        async function fetchDestinations() {
            try {
                const response = await fetch('/api/destinations');

                if (response.status === 401) {
                    throw new Error('Please sign in with GitHub to view your destinations.');
                }

                if (!response.ok) {
                    throw new Error('Failed to retrieve destinations');
                }

                const data = await response.json();
                setDestinations(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchDestinations();
    }, []);

    // PUT: Update a destination
    async function updateDestination(id, status, notes) {
        const response = await fetch(`/api/destinations/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status: status,
                notes: notes
            })
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.message || 'Failed to update destination');
        }

        const updatedDestination = await response.json();

        setDestinations(currentDestinations =>
            currentDestinations.map(destination =>
                destination.id === id
                    ? updatedDestination
                    : destination
            )
        );
    }

    // DELETE: Remove a destination
    async function deleteDestination(id) {
        const response = await fetch(`/api/destinations/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.message || 'Failed to remove destination');
        }

        setDestinations(currentDestinations =>
            currentDestinations.filter(destination =>
                destination.id !== id
            )
        );
    }

    // Calculate destination totals
    const visitedCount = destinations.filter(destination =>
        destination.status === 'visited'
    ).length;

    const wantToVisitCount = destinations.filter(destination =>
        destination.status === 'want_to_visit'
    ).length;

    return (
        <section className="page-content">
            <h2>My Destinations</h2>

            <p>
                Keep track of the countries you have visited
                and the places you want to explore.
            </p>

            {loading && (
                <p role="status">Loading destinations...</p>
            )}

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <>
                    <div className="destination-summary">
                        <div className="summary-card">
                            <h3>{destinations.length}</h3>
                            <p>Total Destinations</p>
                        </div>

                        <div className="summary-card">
                            <h3>{wantToVisitCount}</h3>
                            <p>Want to Visit</p>
                        </div>

                        <div className="summary-card">
                            <h3>{visitedCount}</h3>
                            <p>Visited</p>
                        </div>
                    </div>

                    {destinations.length === 0 && (
                        <p>
                            You have no saved destinations.
                            Explore countries to start your travel bucket list!
                        </p>
                    )}

                    <div className="country-grid">
                        {destinations.map(destination => (
                            <DestinationCard
                                key={destination.id}
                                destination={destination}
                                onUpdate={updateDestination}
                                onDelete={deleteDestination}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}

export default MyDestinations;
