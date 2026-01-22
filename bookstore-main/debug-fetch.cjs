const axios = require('axios');

async function testFetch() {
    try {
        console.log('Fetching product 1...');
        const res = await axios.get('http://localhost:5001/api/products/1');
        console.log('Status:', res.status);
        console.log('Data:', JSON.stringify(res.data, null, 2));
    } catch (error) {
        console.error('Error fetching product:', error.message);
        if (error.response) {
            console.error('Response Status:', error.response.status);
            console.error('Response Data:', error.response.data);
        }
    }
}

testFetch();
