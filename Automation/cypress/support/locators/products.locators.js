export const productsLocators = {
  // Header
  productsHeader: '[data-cy="products-header"] > .flex > div',
  productsTitle: '[data-cy="products-title"]',
  addProductBtn: '[data-cy="add-product-btn"]',
  productsCount: '[data-cy="products-count"]',
  
  // Recherche et filtres
  searchContainer: '[data-cy="search-container"] > [data-cy="search-input"]',
  categoryFilter: '[data-cy="category-filter"]',
  stockFilter: '[data-cy="stock-filter"]',
  
  // Tableau
  productsTableContainer: '[data-cy="products-table-container"]',
  productsTable: '[data-cy="products-table"]',
  tableHeader: '[data-cy="table-header"]',
  tableBody: '[data-cy="table-body"]',
  
  // En-têtes colonnes
  thProduct: '[data-cy="th-product"]',
  thSku: '[data-cy="th-sku"]',
  thCategory: '[data-cy="th-category"]',
  thQuantity: '[data-cy="th-quantity"]',
  thPrice: '[data-cy="th-price"]',
  thStatus: '[data-cy="th-status"]',
  thActions: '[data-cy="th-actions"]',
  
  // Pagination
  paginationContainer: '[data-cy="pagination-container"]',
  paginationInfo: '[data-cy="pagination-info"]',
  currentPage: '[data-cy="current-page"]',
  prevPage: '[data-cy="prev-page"]',
  nextPage: '[data-cy="next-page"]',
  
  // Messages
  noResults: '[data-cy="no-results"]',
  successMessage: '[data-cy="success-message"]',
  errorMessage: '[data-cy="error-message"]',
  confirmDialog: '[data-cy="confirm-dialog"]',
  confirmYes: '[data-cy="confirm-yes"]',
  
  // Formulaire produit
  inputName: '[data-cy="input-name"]',
  inputDescription: '[data-cy="input-description"]',
  inputPrice: '[data-cy="input-price"]',
  inputQuantity: '[data-cy="input-quantity"]',
  selectCategory: '[data-cy="select-category"]',
  submitBtn: '[data-cy="submit-btn"]'
};