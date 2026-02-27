class LoginPage {
  elements = {
    usernameInput: () => cy.get('[data-cy="email-input"]'),
    passwordInput: () => cy.get('[data-cy="password-input"]'),
    loginButton: () => cy.get('[data-cy="login-submit"]'),
    errorMessage: () => cy.get('[data-cy="login-error"]'),
    UserRole: () => cy.get('[data-cy="user-menu-toggle"]')
  };

  visit() {
    cy.visit('/login');
    return this;
  }

  fillUsername(username) {
    this.elements.usernameInput().clear().type(username);
    return this;
  }

  fillPassword(password) {
    this.elements.passwordInput().clear().type(password, { log: false });
    return this;
  }

  clickLogin() {
    this.elements.loginButton().click();
    return this;
  }

  login(username, password) {
    this.visit();
    this.fillUsername(username);
    this.fillPassword(password);
    this.clickLogin();
    return this;
  }

  verifySuccessfulLogin() {
    cy.url().should('include', '/dashboard');
    this.elements.UserRole().should('be.visible');  //*cy.get('[data-cy="user-menu-toggle"]')
    return this;
  }

  verifyErrorMessage(message) {
    this.elements.errorMessage().should('be.visible').and('contain', message);
    return this;
  }
}

export default new LoginPage();