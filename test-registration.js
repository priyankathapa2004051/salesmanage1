// Test registration endpoint
const testRegistration = async () => {
  try {
    const response = await fetch('http://localhost:8080/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test Manager',
        email: 'testmanager@example.com',
        password: 'password123',
        role: 'MANAGER'
      })
    });

    const data = await response.json();
    console.log('Registration Response:', data);
    
    if (response.ok) {
      console.log('✅ Registration successful!');
    } else {
      console.log('❌ Registration failed:', data.message);
    }
  } catch (error) {
    console.error('❌ Network error:', error.message);
  }
};

testRegistration();