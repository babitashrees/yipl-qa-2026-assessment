class LoginPage {
  email_input = "[data-testid=login-email]";
  password_input = "[data-testid=login-password]";
  login_button = "[data-testid=login-submit]";

  enterEmail(email) {
    cy.typeWithClear(this.email_input, email);
  }

  enterPassword(password) {
    cy.typeWithClear(this.password_input, password);
  }

  clickLoginButton() {
    cy.clickElement(this.login_button);
  }

  login(email, password) {
    this.enterEmail(email);
    this.enterPassword(password);
    this.clickLoginButton();
  }

  loginAndVerify(email, password) {
    cy.intercept("POST", "notes/api/users/login").as(`login`);
    this.login(email, password);
    cy.wait(`@login`).then((response) => {
      expect(response.response.statusCode).to.eq(200);
    });
    cy.url().should("include", "/notes/app");
  }
}
export { LoginPage };
