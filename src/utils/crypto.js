import CryptoJS from 'crypto-js';

// The provided 32-byte encryption key (Base64 encoded)
const ENCRYPTION_KEY_B64 = 'a6T8tOCYiSzDTrcqPvCbJfy0wSQOVcfaevH0gtwCtoU=';

/**
 * Encrypts the request body using AES-256-CBC.
 * Generates a random 16-byte IV and prepends it to the result.
 * 
 * @param {any} data - The data to encrypt (automatically stringified if object)
 * @returns {string} - Hex encoded string containing IV + Ciphertext
 */
export const encryptBody = (data) => {
    try {
        const text = typeof data === 'object' ? JSON.stringify(data) : String(data);
        const key = CryptoJS.enc.Base64.parse(ENCRYPTION_KEY_B64);
        const iv = CryptoJS.lib.WordArray.random(16);

        const encrypted = CryptoJS.AES.encrypt(text, key, {
            iv: iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });

        // Prepend IV (32 hex chars) to ciphertext hex
        return iv.toString(CryptoJS.enc.Hex) + encrypted.ciphertext.toString(CryptoJS.enc.Hex);
    } catch (error) {
        console.error('Encryption error:', error);
        throw new Error('Failed to encrypt request body');
    }
};

/**
 * Decrypts the response using AES-256-CBC.
 * Extracts the 16-byte IV from the beginning of the ciphertext.
 * 
 * @param {string} encryptedHex - Hex encoded string containing IV + Ciphertext
 * @returns {any} - The decrypted data (parsed as JSON if possible)
 */
export const decryptResponse = (encryptedHex) => {
    try {
        if (!encryptedHex || encryptedHex.length < 32) {
            throw new Error('Invalid encrypted data format');
        }

        const key = CryptoJS.enc.Base64.parse(ENCRYPTION_KEY_B64);

        // Extract IV (first 32 hex characters = 16 bytes)
        const ivHex = encryptedHex.substring(0, 32);
        const ciphertextHex = encryptedHex.substring(32);

        const iv = CryptoJS.enc.Hex.parse(ivHex);
        const ciphertext = CryptoJS.enc.Hex.parse(ciphertextHex);

        const decrypted = CryptoJS.AES.decrypt(
            { ciphertext: ciphertext },
            key,
            {
                iv: iv,
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7
            }
        );

        const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
        if (!decryptedText) {
            throw new Error('Decryption resulted in empty string (possibly wrong key or corrupted data)');
        }

        try {
            return JSON.parse(decryptedText);
        } catch (e) {
            return decryptedText;
        }
    } catch (error) {
        console.error('Decryption error:', error);
        throw new Error('Failed to decrypt response');
    }
};
