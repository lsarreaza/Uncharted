
import {
    getDestinations,
    createDestination,
    updateDestination,
    deleteDestination
} from '../models/destinationModel.js';

const validStatuses = ['want_to_visit', 'visited'];

// Check if destination ID is valid
function isValidId(id) {
    return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

// GET: Retrieve all saved destinations
export async function getAllDestinations(req, res) {
    try {
        const destinations = await getDestinations(req.userId);

        res.status(200).json(destinations);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: 'Failed to retrieve destinations'
        });
    }
}

// POST: Save a new destination
export async function addDestination(req, res) {
    try {
        const {
            country_code,
            country_name,
            flag_url = null,
            status = 'want_to_visit',
            notes = ''
        } = req.body ?? {};

        // Validate country code
        if (typeof country_code !== 'string' || country_code.trim().length !== 3) {
            return res.status(400).json({
                message: 'Country code must contain three characters'
            });
        }

        // Validate country name
        if (typeof country_name !== 'string' || !country_name.trim()) {
            return res.status(400).json({
                message: 'Country name is required'
            });
        }

        if (country_name.trim().length > 150) {
            return res.status(400).json({
                message: 'Country name is too long'
            });
        }

        // Validate travel status
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid travel status'
            });
        }

        // Validate optional fields
        if (typeof notes !== 'string') {
            return res.status(400).json({
                message: 'Notes must be text'
            });
        }

        if (flag_url !== null && typeof flag_url !== 'string') {
            return res.status(400).json({
                message: 'Invalid flag URL'
            });
        }

        const destination = await createDestination(req.userId, {
            country_code: country_code.trim().toUpperCase(),
            country_name: country_name.trim(),
            flag_url,
            status,
            notes
        });

        res.status(201).json(destination);

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'This country is already saved'
            });
        }

        console.error(error.message);
        res.status(500).json({
            message: 'Failed to save destination'
        });
    }
}

// PUT: Update an existing destination
export async function editDestination(req, res) {
    try {
        const id = Number(req.params.id);
        const { status, notes } = req.body ?? {};

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'Invalid destination ID'
            });
        }

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid travel status'
            });
        }

        if (typeof notes !== 'string') {
            return res.status(400).json({
                message: 'Notes must be text'
            });
        }

        const destination = await updateDestination(
            id,
            req.userId,
            status,
            notes
        );

        if (!destination) {
            return res.status(404).json({
                message: 'Destination not found'
            });
        }

        res.status(200).json(destination);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: 'Failed to update destination'
        });
    }
}

// DELETE: Remove a destination
export async function removeDestination(req, res) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'Invalid destination ID'
            });
        }

        const destination = await deleteDestination(
            id,
            req.userId
        );

        if (!destination) {
            return res.status(404).json({
                message: 'Destination not found'
            });
        }

        res.status(200).json({
            message: 'Destination deleted successfully'
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: 'Failed to delete destination'
        });
    }
}
