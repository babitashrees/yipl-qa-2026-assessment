export const getPublicVar = (key) => {
  return Cypress.expose(key);
};
