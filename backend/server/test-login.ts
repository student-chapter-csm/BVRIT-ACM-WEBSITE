import axios from 'axios';

async function test() {
    const url = 'http://localhost:3000/auth/login';
    const credentials = {
        email: 'webmaster@bvrit.acm',
        password: 'StrongPassword123',
    };

    console.log('Testing login with correct credentials...');
    try {
        const response = await axios.post(url, credentials);
        console.log('✅ Status:', response.status);
        console.log('✅ JWT Received:', response.data.accessToken ? 'YES' : 'NO');
        console.log('✅ Admin Details:', response.data.admin);
    } catch (error: any) {
        console.error('❌ Login failed:', error.response?.status, error.response?.data);
    }

    console.log('\nTesting login with wrong password...');
    try {
        await axios.post(url, { ...credentials, password: 'WrongPassword' });
    } catch (error: any) {
        console.log('✅ Correctly rejected with status:', error.response?.status);
    }
}

// Note: Ensure server is running before executing this
test();
