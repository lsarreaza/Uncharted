
const BASE_URL = 'https://countries.dev';

// GET: Retrieve all countries
export async function getAllCountries(req, res) {
    try {
        const response = await fetch(`${BASE_URL}/countries`);

        if (!response.ok) {
            return res.status(502).json({
                message: 'Failed to retrieve countries'
            });
        }

        const countries = await response.json();

        res.status(200).json(countries);
    } catch (error) {
        console.error(error.message);
        res.status(502).json({
            message: 'Unable to connect to Countries API'
        });
    }
}

// GET: Retrieve a specific country
export async function getCountryByCode(req, res) {
    try {
        const { code } = req.params;

        const response = await fetch(
            `${BASE_URL}/alpha/${encodeURIComponent(code)}`
        );

        if (response.status === 404) {
            return res.status(404).json({
                message: 'Country not found'
            });
        }

        if (!response.ok) {
            return res.status(502).json({
                message: 'Failed to retrieve country'
            });
        }

        const country = await response.json();

        res.status(200).json(country);
    } catch (error) {
        console.error(error.message);
        res.status(502).json({
            message: 'Unable to connect to Countries API'
        });
    }
}
