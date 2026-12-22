import { TestUser } from "../types/test_user"
import {test as base} from "@playwright/test"

type TestData = {
  testUser: TestUser
}

export const test = base.extend<TestData>({

  testUser: async ({request}, use) => {
  // Create the user via API
  const user = generateRandomUser();
  await request.post("api/users", {data: user});

  //Goes to the chat
  await use(user);

  //Delete user after test
  await request.delete(`/api/users${user.id}`);
  },

  apiToken: [async ({}, use) => {
    const token = await getAuthToken();
    await use(token);
  }, {scope: 'worker'}]

})

function generateRandomUser(){
  return {id: '123'}
}