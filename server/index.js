const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

app.get('/api/weather', async (req, res) => {
    const {city} = req.query;
    const apiKey = process.env.API_KEY?.trim();

    if (!apiKey) {
        console.error('API_KEY environment variable is not set');
        return res.status(500).json({ error: 'Server is missing the weather API key' });
    }

    if (!city) {
        return res.status(400).json({ error: 'Please enter a city' });
    }

    try {
        const params = new URLSearchParams({ key: apiKey, q: city, days: '3' });
        const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?${params}`);

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message ?? response.statusText;
            console.error('Error fetching weather data:', response.status, message);
            return res.status(response.status).json({ error: message || 'Failed to fetch weather data' });
        }

        const data = await response.json();
        return res.json(data);

    } catch (error) {
        console.error('Error fetching weather data:', error);
        return res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});