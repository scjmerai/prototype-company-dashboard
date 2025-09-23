// Test the actual API endpoint
const axios = require('axios');

async function testAPI() {
  try {
    const response = await axios.get('https://www.thepeach.ai/api/crime-and-configuration/companies/3efa495c-663c-4011-85e4-7cbe42b17353/analytics/attribution', {
      headers: {
        'x-api-key': 'hmSRB5MGKmnBBCejnyudn4sr48YTuq6rbnhajR54'
      },
      params: {
        groupBy: 'all',
        conversionEvent: 'PURCHASE_COMPLETED',
        start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        end: new Date().toISOString()
      }
    });
    
    console.log('API Response:', JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('API Error:', error.response?.data || error.message);
  }
}

testAPI();