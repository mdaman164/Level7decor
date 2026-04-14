/**
 * Example API Usage
 * Run this file: node examples/example-requests.js
 * Make sure the server is running on http://localhost:3000
 */

const http = require('http');

const API_URL = 'http://localhost:3000';

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, API_URL);
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          body: JSON.parse(body),
        });
      });
    });

    req.on('error', reject);
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

// Example requests
async function runExamples() {
  try {
    console.log('\n========== PROJECT MANAGEMENT API EXAMPLES ==========\n');

    // 1. Health Check
    console.log('1️⃣  Health Check');
    let response = await makeRequest('GET', '/health');
    console.log(`Status: ${response.status}`);
    console.log('Response:', JSON.stringify(response.body, null, 2));
    console.log('\n---\n');

    // 2. Create Projects
    console.log('2️⃣  Creating Projects...');
    const project1 = {
      title: 'Website Redesign',
      description: 'Redesign the company website with modern UI/UX',
      budget: 5000,
      status: 'in-progress',
      priority: 'high',
      contact: 'John Doe',
      dueDate: '2026-05-31',
      location: 'Remote',
    };
    response = await makeRequest('POST', '/projects', project1);
    console.log(`Status: ${response.status}`);
    console.log('Response:', JSON.stringify(response.body, null, 2));
    const projectId1 = response.body.id;
    console.log('\n---\n');

    const project2 = {
      title: 'Mobile App Development',
      description: 'Build iOS and Android version of our platform',
      budget: 15000,
      status: 'pending',
      priority: 'high',
      contact: 'Jane Smith',
      dueDate: '2026-08-31',
      location: 'New York',
    };
    response = await makeRequest('POST', '/projects', project2);
    console.log(`Status: ${response.status}`);
    console.log('Created project ID:', response.body.id);
    console.log('\n---\n');

    // 3. Get All Projects
    console.log('3️⃣  Getting All Projects...');
    response = await makeRequest('GET', '/projects');
    console.log(`Status: ${response.status}`);
    console.log('Total projects:', response.body.count);
    console.log('Response:', JSON.stringify(response.body, null, 2));
    console.log('\n---\n');

    // 4. Get Specific Project
    console.log(`4️⃣  Getting Project by ID (${projectId1})...`);
    response = await makeRequest('GET', `/projects/${projectId1}`);
    console.log(`Status: ${response.status}`);
    console.log('Response:', JSON.stringify(response.body, null, 2));
    console.log('\n---\n');

    // 5. Update Project
    console.log(`5️⃣  Updating Project (${projectId1})...`);
    const updateData = {
      title: 'Website Redesign - Updated',
      description: 'Redesign with new brand guidelines',
      budget: 6000,
      status: 'in-progress',
      priority: 'high',
      contact: 'John Doe',
      dueDate: '2026-06-15',
      location: 'Remote',
    };
    response = await makeRequest('PUT', `/projects/${projectId1}`, updateData);
    console.log(`Status: ${response.status}`);
    console.log('Response:', JSON.stringify(response.body, null, 2));
    console.log('\n---\n');

    // 6. Delete Project
    console.log(`6️⃣  Deleting Project (${projectId1})...`);
    response = await makeRequest('DELETE', `/projects/${projectId1}`);
    console.log(`Status: ${response.status}`);
    console.log('Response:', JSON.stringify(response.body, null, 2));
    console.log('\n---\n');

    // 7. Verify Deletion
    console.log('7️⃣  Getting All Projects (after deletion)...');
    response = await makeRequest('GET', '/projects');
    console.log(`Status: ${response.status}`);
    console.log('Total projects:', response.body.count);
    console.log('Response:', JSON.stringify(response.body, null, 2));

    console.log('\n========== EXAMPLES COMPLETED ==========\n');
  } catch (error) {
    console.error('Error:', error.message);
    console.log('\n❌ Make sure the server is running on http://localhost:3000');
    console.log('Run: npm start\n');
  }
}

// Run examples
runExamples();
