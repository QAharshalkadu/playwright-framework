// import { test, expect } from '@playwright/test'

// test('Get API', async ({ request }) => {
//   const response = await request.get('https://reqres.in/api/users?page=', {
//     headers: {
//       'x-api-key': 'reqres_503405e5079042cb84358d4cae85ba03',
//     },
//   })

//   console.log(await response.json())
//   expect(response.status()).toBe(200)
// })

// test('Create User using POST API', async ({ request }) => {
//   var user = {
//     name: 'Premchand',
//     job: 'Trainer',
//   }

//   const response = await request.post('https://reqres.in/api/users', {
//     data: user,
//     headers: { 'x-api-key': 'reqres_503405e5079042cb84358d4cae85ba03' },
//   })

//   var responseJson = await response.json()
// })