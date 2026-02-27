import LoginPage from './pages/LoginPage';

// Commande de login avec session (pour garder la session entre les tests)
Cypress.Commands.add('login', (username, password, options = {}) => {
  const { cacheSession = true } = options;
  
  if (cacheSession) {
    cy.session([username, password], () => {
      LoginPage.login(username, password);
      cy.url().should('include', '/dashboard');
    });
  } else {
    LoginPage.login(username, password);
  }
});

// Commande pour créer un produit via API (plus rapide que UI)
Cypress.Commands.add('createProductViaApi', (product) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/products`,
    body: product,
    headers: {
      'Authorization': `Bearer ${Cypress.env('authToken')}`
    }
  }).then((response) => {
    expect(response.status).to.eq(201);
    return response.body;
  });
});

// Commande pour créer un utilisateur via API
Cypress.Commands.add('createUserViaApi', (user) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/users`,
    body: user,
    headers: {
      'Authorization': `Bearer ${Cypress.env('authToken')}`
    }
  }).then((response) => {
    expect(response.status).to.eq(201);
    return response.body;
  });
});

// Commande pour nettoyer les données de test
Cypress.Commands.add('cleanupTestData', () => {
  cy.request({
    method: 'DELETE',
    url: `${Cypress.env('apiUrl')}/test-data/cleanup`,
    headers: {
      'Authorization': `Bearer ${Cypress.env('authToken')}`
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
  });
});