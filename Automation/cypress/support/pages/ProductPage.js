class ProductPage {
  elements = {
    // Liste produits
    pageTitle: () => cy.get('[data-cy=products-title]'),
    addProductBtn: () => cy.get('[data-cy=add-product-btn]'),
    searchInput: () => cy.get('[data-cy=search-products]'),
    productsTable: () => cy.get('[data-cy=products-table]'),
    productRows: () => cy.get('[data-cy=product-row]'),
    
    // Actions
    editBtn: (productId) => cy.get(`[data-cy=edit-product-${productId}]`),
    deleteBtn: (productId) => cy.get(`[data-cy=delete-product-${productId}]`),
    
    // Formulaire
    nameInput: () => cy.get('[data-cy=product-name-input]'),
    priceInput: () => cy.get('[data-cy=product-price-input]'),
    stockInput: () => cy.get('[data-cy=product-stock-input]'),
    categorySelect: () => cy.get('[data-cy=product-category-select]'),
    saveBtn: () => cy.get('[data-cy=save-product-btn]'),
    cancelBtn: () => cy.get('[data-cy=cancel-btn]'),
    
    // Messages
    successMessage: () => cy.get('[data-cy=success-message]'),
    errorMessage: () => cy.get('[data-cy=error-message]'),
    confirmDialog: () => cy.get('[data-cy=confirm-dialog]'),
    
    // Accès refusé
    accessDenied: () => cy.get('[data-cy=access-denied]')
  };

  visit() {
    cy.visit('/products');
    return this;
  }

  clickAddProduct() {
    this.elements.addProductBtn().click();
    return this;
  }

  fillProductForm(product) {
    if (product.name) this.elements.nameInput().clear().type(product.name);
    if (product.price !== undefined) this.elements.priceInput().clear().type(product.price.toString());
    if (product.stock !== undefined) this.elements.stockInput().clear().type(product.stock.toString());
    if (product.category) this.elements.categorySelect().select(product.category);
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

  searchProduct(searchTerm) {
    this.elements.searchInput().clear().type(searchTerm);
    cy.wait(300);
    return this;
  }

  clickEditProduct(productId) {
    this.elements.editBtn(productId).click();
    return this;
  }

  clickDeleteProduct(productId) {
    this.elements.deleteBtn(productId).click();
    this.elements.confirmDialog().should('be.visible');
    cy.get('[data-cy=confirm-yes]').click();
    return this;
  }

  verifyProductInList(productName) {
    this.elements.productsTable().should('contain', productName);
    return this;
  }

  verifyProductNotInList(productName) {
    this.elements.productsTable().should('not.contain', productName);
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

  getProductCount() {
    return this.elements.productRows().then($rows => $rows.length);
  }
}

export default new ProductPage();