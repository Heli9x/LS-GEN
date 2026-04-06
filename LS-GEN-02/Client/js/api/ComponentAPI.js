const BASE_URL = 'http://127.0.0.1:5000';
export const ComponentAPI = {
    async upload(name, pixelData) {
        const payload = { name, data: pixelData };
        const response = await fetch(`${BASE_URL}/createComponent`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await response.json();
        return result;
    },
    async load(name) {
        const response = await fetch(`${BASE_URL}/getComponent?name=${name}`);
        
        if (!response.ok) {
            throw new Error('Component not found');
        }
        const pixelData = await response.json();
        return pixelData;
    },

    async list() {
        const response = await fetch(`${BASE_URL}/listComponents`);
        const data = await response.json();
        return data.components;
    },

    async saveImage(name, data){
        const payload = {"name":name, "data": data};
        const response = await fetch(`${BASE_URL}/createImage`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        });
        const res = await response.json();
        return res;
    }
};