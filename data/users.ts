import { TestUser } from "../types/test_user";

export const USERS: Record<string, TestUser> = {
  standard: {
    email: process.env.STANDARD_USER_EMAIL ?? '',
    password: process.env.STANDARD_USER_PASSWORD ?? ''
  },
  ivalidUser: {
    email: "standard_user",
    password: "wrong",
  }
}