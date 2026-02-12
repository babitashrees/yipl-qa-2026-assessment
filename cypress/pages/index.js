import { Common } from "./Common";
import { LoginPage } from "./LoginPage";
import { getPublicVar } from "../support/env-setup";

const testEnv = getPublicVar();

const common = new Common();
const loginPage = new LoginPage();

export { common, loginPage };
