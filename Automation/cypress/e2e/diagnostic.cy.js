describe('Diagnostic - Vérification des éléments', () => {
  
  it('Vérifie que la page login est accessible', () => {
    cy.visit('/login');
    cy.url().should('include', '/login');
    cy.get('[data-cy="login-title"]').should('be.visible');
    cy.log('✅ Page login OK');
  });

  it('Vérifie que le dashboard est protégé', () => {
    cy.visit('/dashboard');
    cy.url().should('include', '/login');
    cy.log('✅ Dashboard protégé OK');
  });

  it('Vérifie les identifiants admin', () => {
    cy.visit('/login');
    cy.get('[data-cy="email-input"]').type('admin@smartstock.com');
    cy.get('[data-cy="password-input"]').type('admin123');
    cy.get('[data-cy="login-submit"]').click();
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
    cy.log('✅ Identifiants admin OK');
  });
});