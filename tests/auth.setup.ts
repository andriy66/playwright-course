import { test as setup} from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { USERS } from "../data/users";

const authFile = "playwright/.auth/user.json";

setup("authenticate as standard user", async ({page}) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(USERS.standard.email, USERS.standard.password);
  await page.waitForURL("**/inventory.html");
  await page.context().storageState({path: authFile})
})