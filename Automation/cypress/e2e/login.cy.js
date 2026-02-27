import LoginPage from '../support/pages/LoginPage.js';

describe('Module Authentification', () => {
  
  const admin = {
    email: 'admin@smartstock.com',
    password: 'admin123'
  };

  const user = {
    email: 'test1@smartstock.com',
    password: 'userPass'
  };

  beforeEach(() => {
    LoginPage.visit();
  });

  it('TC_LOGIN_001 - La page de login doit se charger', () => {
    cy.url().should('include', '/login');
    cy.log('✅ Page de login chargée');
  });

  it('TC_LOGIN_002 - Tous les éléments doivent être présents', () => {
    cy.get('[data-cy="login-title"]').should('be.visible');
    cy.get('[data-cy="email-input"]').should('be.visible');
    cy.get('[data-cy="password-input"]').should('be.visible');
    cy.get('[data-cy="login-submit"]').should('be.visible');
    cy.log('✅ Tous les éléments sont présents');
  });

  it('TC_LOGIN_003 - Connexion avec identifiants valides (admin)', () => {
    LoginPage.login(admin.email, admin.password);
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
    cy.log('✅ Connexion admin réussie');
  });

  it('TC_LOGIN_004 - Déconnexion', () => {
    LoginPage.login(admin.email, admin.password);
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
    
    // ✅ Vérifions que l'élément existe avant de cliquer
    cy.get('[data-cy="user-menu-toggle"]').should('be.visible').click();
    cy.get('[data-cy="logout-btn"]').should('be.visible').click();
    
    cy.url().should('include', '/login');
    cy.log('✅ Déconnexion réussie');
  });

  it('TC_LOGIN_005 - Connexion avec identifiants utilisateur normal', () => {
    LoginPage.login(user.email, user.password);
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
    cy.log('✅ Connexion utilisateur réussie');
  });
});