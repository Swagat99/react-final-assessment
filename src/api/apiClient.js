import { encryptBody, decryptResponse } from '../utils/crypto';

// Replace with your actual backend base URL
const BASE_URL = 'http://localhost:8080/api'; 

/**
 * A central API client that handles authentication and encryption/decryption.
 * 
 * @param {string} endpoint - The API endpoint (e.g., '/dashboard/stats')
 * @param {object} options - Fetch options and custom configuration
 * @param {boolean} options.encryptReq - Set to true to encrypt the request body
 * @param {boolean} options.decryptRes - Set to true to decrypt the response body
 * @returns {Promise<any>} - The parsed response data
 */
export const apiClient = async (endpoint, options = {}) => {
    const { 
        method = 'GET', 
        body, 
        encryptReq = false, 
        decryptRes = false, 
        ...customConfig 
    } = options;
    
    // Set up default headers
    const headers = {
        'Content-Type': 'application/json',
        ...customConfig.headers,
    };

    // Automatically attach token if available
    const token = sessionStorage.getItem('access_token');
    if (token) {
        headers['Authorization'] = `Bearer ${token}`; 
    }

    const config = {
        method,
        headers,
        ...customConfig,
    };

    // Handle request body and encryption
    if (body) {
        if (encryptReq) {
            const encryptedBodyHex = encryptBody(body);
            // Most systems either expect plain text or { "data": "hex" }
            // If the server complains, we might need to send just encryptedBodyHex
            config.body = JSON.stringify({ data: encryptedBodyHex }); 
        } else {
            config.body = JSON.stringify(body);
        }
    }

    try {
        const fetchUrl = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
        const response = await fetch(fetchUrl, config);
        
        // Parse the response
        let responseData;
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
             responseData = await response.json();
             
             // Handle decryption
             if (decryptRes && responseData) {
                 if (typeof responseData.data === 'string') {
                     // If the 'data' property holds the encrypted string, decrypt it and replace.
                     responseData.data = decryptResponse(responseData.data);
                 } else if (typeof responseData.encryptedData === 'string') {
                     responseData.data = decryptResponse(responseData.encryptedData);
                 } else if (typeof responseData === 'string') {
                     // If the entire JSON is just a string
                     responseData = decryptResponse(responseData);
                 }
             }
        } else {
             const text = await response.text();
             if (decryptRes && text) {
                 responseData = decryptResponse(text);
             } else {
                 responseData = text;
             }
        }

        if (!response.ok) {
            throw new Error(responseData.message || `API error: ${response.status}`);
        }

        return responseData;

    } catch (error) {
        console.error(`API Call failed for ${endpoint}:`, error);
        throw error;
    }
};
