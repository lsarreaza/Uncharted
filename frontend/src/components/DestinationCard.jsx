
import { useState } from 'react';

function DestinationCard({ destination, onUpdate, onDelete }) {
    const [status, setStatus] = useState(destination.status);
    const [notes, setNotes] = useState(destination.notes || '');
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Update destination
    async function handleUpdate(event) {
        event.preventDefault();

        setSaving(true);
        setMessage('');
        setError('');

        try {
            await onUpdate(destination.id, status, notes);
            setMessage('Destination updated successfully!');
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    // Delete destination
    async function handleDelete() {
        if (!window.confirm(`Remove ${destination.country_name}?`)) {
            return;
        }

        setSaving(true);
        setMessage('');
        setError('');

        try {
            await onDelete(destination.id);
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <article className="country-card">
            {destination.flag_url && (
                <img
                    className="country-flag"
                    src={destination.flag_url}
                    alt={`Flag of ${destination.country_name}`}
                    loading="lazy"
                />
            )}

            <div className="country-info">
                <h3>{destination.country_name}</h3>

                <form
                    className="destination-form"
                    onSubmit={handleUpdate}
                >
                    <label htmlFor={`status-${destination.id}`}>
                        Travel status
                    </label>

                    <select
                        id={`status-${destination.id}`}
                        value={status}
                        onChange={event => setStatus(event.target.value)}
                        disabled={saving}
                    >
                        <option value="want_to_visit">
                            Want to visit
                        </option>

                        <option value="visited">
                            Visited
                        </option>
                    </select>

                    <label htmlFor={`notes-${destination.id}`}>
                        Travel notes
                    </label>

                    <textarea
                        id={`notes-${destination.id}`}
                        rows="4"
                        placeholder="Add your travel notes..."
                        value={notes}
                        onChange={event => setNotes(event.target.value)}
                        disabled={saving}
                    />

                    <div className="destination-actions">
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            Save Changes
                        </button>

                        <button
                            type="button"
                            className="delete-button"
                            onClick={handleDelete}
                            disabled={saving}
                        >
                            Remove
                        </button>
                    </div>
                </form>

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
            </div>
        </article>
    );
}

export default DestinationCard;
