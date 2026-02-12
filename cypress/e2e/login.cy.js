import { loginPage } from "../pages";
import { getPublicVar } from "../support/env-setup";

describe("Login Page Tests", () => {
  const baseUrl = getPublicVar("baseUrl");
  before(() => {
    Cypress.session.clearAllSavedSessions();
  });
  beforeEach(() => {
    cy.visit(`${baseUrl}/notes/app/login`);
  });

  it("should login successfully with valid credentials", () => {
    cy.env(["email", "password"]).then(({ email, password }) => {
      loginPage.loginAndVerify(email, password);
    });
  });
});
