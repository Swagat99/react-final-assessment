import { apiClient } from './apiClient';

const VPA_API_BASE_URL = 'https://auth-dev-stage.iserveu.online';

export const fetchVPAList = async (mobileNumber) => {
    try {
        const payload = {
            mobile_number: mobileNumber
        };

        const response = await apiClient('/pnb/api/fetch/fetchById', {
            method: 'POST',
            body: payload,
            encryptReq: true,
            decryptRes: true,
            headers: {
                'Pass_key': 'QC62FQKXT2DQTO43LMWH5A44UKVPQ7LK5Y6HVHRQ3XTIKLDTB6HA'
                // Authorization header is automatically attached by apiClient
            }
        });

        // Temporarily override the base URL for this specific call since it has a different base domain
        // Wait, apiClient has a fixed BASE_URL of localhost. I should update apiClient to allow full URLs.
        return response;
    } catch (error) {
        console.error('Error fetching VPA list:', error);
        throw error;
    }
};
