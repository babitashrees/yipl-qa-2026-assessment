// Custom command to login for note app
Cypress.Commands.add("login", (email, password) => {
  cy.session([email, password], () => {
    cy.visit("/login");
    cy.get("[data-cy=email-input]").type(email);
    cy.get("[data-cy=password-input]").type(password);
    cy.get("[data-cy=login-button]").click();
  });
});

Cypress.Commands.add("clickElement", (selector) => {
  cy.get(selector).should("be.visible").click();
});
