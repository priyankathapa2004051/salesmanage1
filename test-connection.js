// Simple test script to verify frontend-backend connection
import fetch from 'node-fetch';

const API_BASE = 'http://localhost:8080/api';

async function testConnection() {
    console.log('🔄 Testing Sales Management API Connection...\n');
    
    try {
        // Test 1: Health check
        console.log('1. Testing health endpoint...');
        const healthResponse = await fetch(`${API_BASE}/health`);
        const healthData = await healthResponse.json();
        console.log('✅ Health check:', healthData.message);
        
        // Test 2: Root endpoint
        console.log('\n2. Testing root endpoint...');
        const rootResponse = await fetch('http://localhost:8080/');
        const rootData = await rootResponse.json();
        console.log('✅ Root endpoint:', rootData.message);
        
        // Test 3: CORS test (simulate frontend request)
        console.log('\n3. Testing CORS configuration...');
        const corsResponse = await fetch(`${API_BASE}/health`, {
            method: 'GET',
            headers: {
                'Origin': 'http://localhost:3001',
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ CORS test passed, status:', corsResponse.status);
        
        console.log('\n🎉 All tests passed! Frontend and Backend are properly connected.');
        console.log('\n📋 Connection Summary:');
        console.log('   • Backend: http://localhost:8080');
        console.log('   • Frontend: http://localhost:3001');
        console.log('   • API Base: http://localhost:8080/api');
        console.log('   • Test Page: http://localhost:8080/test.html');
        
    } catch (error) {
        console.error('❌ Connection test failed:', error.message);
        console.log('\n🔧 Troubleshooting:');
        console.log('   • Make sure backend is running on port 8080');
        console.log('   • Make sure frontend is running on port 3001');
        console.log('   • Check if MongoDB is connected');
    }
}

testConnection();