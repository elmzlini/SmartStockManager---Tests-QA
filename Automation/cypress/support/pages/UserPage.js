class UserPage {
  elements = {
    // Liste utilisateurs
    pageTitle: () => cy.get('[data-cy=users-title]'),
    addUserBtn: () => cy.get('[data-cy=add-user-btn]'),
    searchInput: () => cy.get('[data-cy=search-users]'),
    usersTable: () => cy.get('[data-cy=users-table]'),
    userRows: () => cy.get('[data-cy=user-row]'),
    
    // Actions
    editBtn: (userId) => cy.get(`[data-cy=edit-user-${userId}]`),
    deleteBtn: (userId) => cy.get(`[data-cy=delete-user-${userId}]`),
    
    // Formulaire
    firstNameInput: () => cy.get('[data-cy=first-name-input]'),
    lastNameInput: () => cy.get('[data-cy=last-name-input]'),
    emailInput: () => cy.get('[data-cy=email-input]'),
    passwordInput: () => cy.get('[data-cy=password-input]'),
    roleSelect: () => cy.get('[data-cy=role-select]'),
    saveBtn: () => cy.get('[data-cy=save-user-btn]'),
    cancelBtn: () => cy.get('[data-cy=cancel-btn]'),
    
    // Messages
    successMessage: () => cy.get('[data-cy=success-message]'),
    errorMessage: () => cy.get('[data-cy=error-message]'),
    confirmDialog: () => cy.get('[data-cy=confirm-dialog]'),
    
    // Accès refusé
    accessDenied: () => cy.get('[data-cy=access-denied]')
  };

  visit() {
    cy.visit('/users');
    return this;
  }

  clickAddUser() {
    this.elements.addUserBtn().click();
    return this;
  }

  fillUserForm(user) {
    if (user.firstName) this.elements.firstNameInput().clear().type(user.firstName);
    if (user.lastName) this.elements.lastNameInput().clear().type(user.lastName);
    if (user.email) this.elements.emailInput().clear().type(user.email);
    if (user.password) this.elements.passwordInput().clear().type(user.password);
    if (user.role) this.elements.roleSelect().select(user.role);
    return this;
  }

  submitForm() {
    this.elements.saveBtn().click();
    return this;
  }

  cancelForm() {
    this.elements.cancelBtn().click();
    return this;
  }

  searchUser(searchTerm) {
    this.elements.searchInput().clear().type(searchTerm);
    cy.wait(300);
    return this;
  }

  clickEditUser(userId) {
    this.elements.editBtn(userId).click();
    return this;
  }

  clickDeleteUser(userId) {
    this.elements.deleteBtn(userId).click();
    this.elements.confirmDialog().should('be.visible');
    cy.get('[data-cy=confirm-yes]').click();
    return this;
  }

  verifyUserInList(userEmail) {
    this.elements.usersTable().should('contain', userEmail);
    return this;
  }

  verifyUserNotInList(userEmail) {
    this.elements.usersTable().should('not.contain', userEmail);
    return this;
  }

  verifySuccessMessage(message) {
    this.elements.successMessage().should('be.visible').and('contain', message);
    return this;
  }

  verifyErrorMessage(message) {
    this.elements.errorMessage().should('be.visible').and('contain', message);
    return this;
  }

  verifyAccessDenied() {
    this.elements.accessDenied().should('be.visible');
    return this;
  }

  getUserCount() {
    return this.elements.userRows().then($rows => $rows.length);
  }

  generateUniqueEmail() {
    const timestamp = Date.now();
    return `user.${timestamp}@test.com`;
  }
}

export default new UserPage();