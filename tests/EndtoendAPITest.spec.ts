import { test, expect } from '@playwright/test';

test('API Testing Flow - GET → POST → PUT → DELETE → GET', async ({ request }) => {

  // 1. GET Users
  const getResponse = await request.get('https://reqres.in/api/users?page=2', {
    headers: { 'x-api-key': 'reqres_503405e5079042cb84358d4cae85ba03' }
  });
  expect(getResponse.status()).toBe(200);
  console.log('GET Response:', await getResponse.json());

  // 2. POST – Create User
  const newUser = { name: 'Prem', job: 'Automation Trainer' };
  const postResponse = await request.post('https://reqres.in/api/users', {
    data: newUser,
    headers: { 'x-api-key': 'reqres_503405e5079042cb84358d4cae85ba03' }
  });
  expect(postResponse.status()).toBe(201);
  const postJson = await postResponse.json();
  console.log('POST Response:', postJson);

  // save userId for next steps
  const userId = postJson.id;
});


// 4. DELETE User
const deleteResponse = await request.delete(https://reqres.in/api/users/${userId}, {
headers: { 'x-api-key': 'reqres_503405e5079042cb84358d4cae85ba03' }
});
expect(deleteResponse.status()).toBe(204);
console.log('DELETE Response: User deleted successfully');

// 5. Verify user deletion
const verifyResponse = await request.get(https://reqres.in/api/users/${userId}, {
headers: { 'x-api-key': 'reqres_503405e5079042cb84358d4cae85ba03' }
});
console.log('Verify GET after DELETE:', await verifyResponse.json());
});
   