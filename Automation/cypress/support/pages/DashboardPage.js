class DashboardPage {
  elements = {
    // Menu utilisateur
    userMenu: () => cy.get('[data-cy=user-menu]'),
    logoutButton: () => cy.get('[data-cy=logout-button]'),
    
    // Navigation
    navProducts: () => cy.get('[data-cy=nav-products]'),
    navStock: () => cy.get('[data-cy=nav-stock]'),
    navUsers: () => cy.get('.px-4 > .justify-between')
  };

  // Déconnexion
  logout() {
    this.elements.userMenu().click();
    this.elements.logoutButton().click();
    cy.url().should('include', '/login');
    return this;
  }

  // Navigation
  goToProducts() {
    this.elements.navProducts().click();
    cy.url().should('include', '/products');
    return this;
  }

  goToStock() {
    this.elements.navStock().click();
    cy.url().should('include', '/stock');
    return this;
  }

  goToUsers() {
    this.elements.navUsers().click();
    cy.url().should('include', '/users');
    return this;
  }

  // Vérifications d'accès
  verifyAdminAccess() {
    this.elements.navUsers().should('be.visible');
    return this;
  }

  verifyUserAccess() {
    this.elements.navUsers().should('not.exist');
    return this;
  }
}

// Export de l'instance unique
const dashboardPage = new DashboardPage();
export default dashboardPage;