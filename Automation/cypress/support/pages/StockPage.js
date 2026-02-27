class StockPage {
  elements = {
    pageTitle: () => cy.get('[data-cy=stock-title]'),
    searchInput: () => cy.get('[data-cy=search-stock]'),
    stockTable: () => cy.get('[data-cy=stock-table]'),
    stockRows: () => cy.get('[data-cy=stock-row]'),
    
    adjustStockBtn: (productId) => cy.get(`[data-cy=adjust-stock-${productId}]`),
    stockInput: () => cy.get('[data-cy=stock-adjustment-input]'),
    saveAdjustmentBtn: () => cy.get('[data-cy=save-adjustment]'),
    
    successMessage: () => cy.get('[data-cy=success-message]'),
    errorMessage: () => cy.get('[data-cy=error-message]'),
    accessDenied: () => cy.get('[data-cy=access-denied]')
  };

  visit() {
    cy.visit('/stock');
    return this;
  }

  searchProduct(searchTerm) {
    this.elements.searchInput().clear().type(searchTerm);
    cy.wait(300);
    return this;
  }

  clickAdjustStock(productId) {
    this.elements.adjustStockBtn(productId).click();
    return this;
  }

  enterStockAdjustment(quantity) {
    this.elements.stockInput().clear().type(quantity.toString());
    return this;
  }

  submitAdjustment() {
    this.elements.saveAdjustmentBtn().click();
    return this;
  }

  getFirstProductStock() {
    return this.elements.stockRows().first()
      .find('[data-cy=stock-quantity]')
      .invoke('text')
      .then(parseInt);
  }

  verifyProductStock(rowIndex, expectedStock) {
    this.elements.stockRows().eq(rowIndex)
      .find('[data-cy=stock-quantity]')
      .should('contain', expectedStock);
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
}

export default new StockPage();