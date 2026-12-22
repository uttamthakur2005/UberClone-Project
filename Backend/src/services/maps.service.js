const axios = require('axios')

module.exports.getAddressCoordinate = async (address) => {
    if (typeof address !== 'string' || !address.trim()) {
        throw new Error('Address is required')
    }

    const apiKey = process.env.GOOGLE_MAPS_API_KEY
    if (!apiKey) {
        throw new Error('Google Maps API key is not configured')
    }

    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address.trim())}&key=${apiKey}`

    try {
        const response = await axios.get(url)
        if (response.data.status === 'OK' && response.data.results.length > 0) {
            const location = response.data.results[0].geometry.location
            return {
                ltd: location.lat,
                lng: location.lng
            }
        }

        throw new Error(response.data.error_message || 'Unable to fetch coordinates')
    } catch (error) {
        console.error(error)
        throw error
    }
}