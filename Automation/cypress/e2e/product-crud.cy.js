import LoginPage from '../support/pages/LoginPage';

describe('Module Gestion des Produits', () => {
  
  const admin = {
    email: 'admin@smartstock.com',
    password: 'admin123'
  };

  const testProduct = {
    name: `Produit Test ${Date.now()}`,
    description: 'Description du produit de test',
    price: 99.99,
    stock: 50,
    category: 'Electronique'
  };

  beforeEach(() => {
    // Connexion en tant qu'admin
    LoginPage.visit();
    cy.get('[data-cy="email-input"]').type(admin.email);
    cy.get('[data-cy="password-input"]').type(admin.password);
    cy.get('[data-cy="login-submit"]').click();
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
  });

  it('TC_PROD_001 - Admin peut accéder à la page des produits', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    cy.url().should('include', '/products');
    cy.get('[data-cy="products-header"]').should('be.visible');
    cy.get('[data-cy="products-title"]').should('contain', 'Produits');
    cy.get('[data-cy="add-product-btn"]').should('be.visible');
    cy.get('[data-cy="products-count"]').should('contain', '7 produits');
    cy.log('✅ Page produits accessible');
  });

  it('TC_PROD_002 - Admin peut voir la liste des produits avec tous les en-têtes', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Vérifier le conteneur principal
    cy.get('[data-cy="products-table-container"]').should('be.visible');
    cy.get('[data-cy="products-table"]').should('be.visible');
    
    // Vérifier les en-têtes du tableau
    cy.get('[data-cy="table-header"]').within(() => {
      cy.get('[data-cy="th-product"]').should('contain', 'Produit');
      cy.get('[data-cy="th-sku"]').should('contain', 'SKU');
      cy.get('[data-cy="th-category"]').should('contain', 'Catégorie');
      cy.get('[data-cy="th-quantity"]').should('contain', 'Quantité');
      cy.get('[data-cy="th-price"]').should('contain', 'Prix');
      cy.get('[data-cy="th-status"]').should('contain', 'Statut');
      cy.get('[data-cy="th-actions"]').should('contain', 'Actions');
    });
    
    // Vérifier le corps du tableau
    cy.get('[data-cy="table-body"]').should('be.visible');
    
    // Compter les lignes
    cy.get('[data-cy="table-body"]').find('tr').its('length').then((rowCount) => {
      cy.log(`📊 Nombre de produits dans le tableau: ${rowCount}`);
      expect(rowCount).to.be.at.least(1);
    });
    
    cy.log('✅ Liste des produits visible avec tous les en-têtes');
  });

  it('TC_PROD_003 - Admin peut créer un nouveau produit', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Récupérer le compteur initial
    cy.get('[data-cy="products-count"]').invoke('text').then((text) => {
      const initialMatch = text.match(/\((\d+) produits\)/);
      const initialCount = initialMatch ? parseInt(initialMatch[1]) : 0;
      cy.log(`📊 Nombre de produits avant ajout: ${initialCount}`);
      
      // Aller au formulaire d'ajout
      cy.get('[data-cy="add-product-btn"]').click();
      cy.url().should('include', '/products/new');
      
      // Remplir le formulaire
      cy.get('form').should('exist').within(() => {
        cy.get('[data-cy="input-name"]').type(testProduct.name);
        cy.get('[data-cy="input-description"]').type(testProduct.description);
        cy.get('[data-cy="input-price"]').type(testProduct.price.toString());
        cy.get('[data-cy="input-quantity"]').type(testProduct.stock.toString());
        cy.get('[data-cy="select-category"]').select(testProduct.category);
        cy.get('[data-cy="submit-btn"]').click();
      });
      
      // Retour à la liste des produits
      cy.url().should('include', '/products');
      
      // Attendre la mise à jour
      cy.wait(2000);
      
      // Recharger la page pour être sûr
      cy.reload();
      
      // Vérifier l'augmentation du compteur
      cy.get('[data-cy="products-count"]').invoke('text').then((newText) => {
        const newMatch = newText.match(/\((\d+) produits\)/);
        const newCount = newMatch ? parseInt(newMatch[1]) : 0;
        cy.log(`📊 Nombre de produits après ajout: ${newCount}`);
        
        // Vérifier que le nombre a augmenté de 1
        expect(newCount).to.equal(initialCount + 1);
        
        // Rechercher le nouveau produit
        cy.get('[data-cy="search-container"] > [data-cy="search-input"]').type(testProduct.name);
        cy.wait(1000);
        
        // Vérifier la présence du nouveau produit
        cy.get('[data-cy="table-body"]').should('contain', testProduct.name);
        
        cy.log(`✅ Produit "${testProduct.name}" ajouté avec succès (${initialCount} → ${newCount})`);
      });
    });
  });

  it('TC_PROD_004 - Admin peut rechercher un produit', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Utiliser la recherche
    cy.get('[data-cy="search-container"] > [data-cy="search-input"]').type('Souris');
    cy.wait(1000);
    
    // Vérifier les résultats
    cy.get('[data-cy="table-body"]').find('tr').its('length').then((resultCount) => {
      cy.log(`📊 Résultats pour "Souris": ${resultCount}`);
      
      if (resultCount > 0) {
        cy.get('[data-cy="table-body"]').find('tr').each(($row) => {
          cy.wrap($row).should('contain', 'Souris');
        });
      }
    });
    
    // Effacer la recherche
    cy.get('[data-cy="search-container"] > [data-cy="search-input"]').clear();
    cy.wait(500);
    
    cy.log('✅ Recherche fonctionnelle');
  });

  it('TC_PROD_005 - Admin peut filtrer par catégorie', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Sélectionner une catégorie
    cy.get('[data-cy="category-filter"]').select('Informatique');
    cy.wait(1000);
    
    // Vérifier que les produits affichés sont de la bonne catégorie
    cy.get('[data-cy="table-body"]').find('tr').each(($row) => {
      cy.wrap($row).find('[data-cy^="product-category-"]').should('contain', 'Informatique');
    });
    
    // Réinitialiser
    cy.get('[data-cy="category-filter"]').select('');
    cy.wait(500);
    
    cy.log('✅ Filtre par catégorie fonctionnel');
  });

  it('TC_PROD_006 - Admin peut filtrer par statut de stock', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Tester le filtre "Stock faible"
    cy.get('[data-cy="stock-filter"]').select('low');
    cy.wait(1000);
    
    // Vérifier que les produits affichés ont le badge "Stock faible"
    cy.get('[data-cy="table-body"]').find('tr').each(($row) => {
      cy.wrap($row).find('[data-cy^="product-status-"]').should('contain', 'Stock faible');
    });
    
    // Réinitialiser
    cy.get('[data-cy="stock-filter"]').select('');
    cy.wait(500);
    
    cy.log('✅ Filtre par stock fonctionnel');
  });

  it('TC_PROD_007 - La pagination est correcte', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Vérifier les informations de pagination
    cy.get('[data-cy="pagination-container"]').should('be.visible');
    cy.get('[data-cy="pagination-info"]').should('contain', 'Affichage de 1 à 7 sur 7 produits');
    cy.get('[data-cy="current-page"]').should('contain', 'Page 1 / 1');
    
    // Vérifier que les boutons sont désactivés (une seule page)
    cy.get('[data-cy="prev-page"]').should('be.disabled');
    cy.get('[data-cy="next-page"]').should('be.disabled');
    
    cy.log('✅ Pagination correcte');
  });

  it('TC_PROD_008 - Vérifie le compteur de produits', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    cy.get('[data-cy="products-count"]').invoke('text').then((text) => {
      cy.log(`📊 Texte du compteur: "${text}"`);
      expect(text).to.match(/\(\d+ produits\)/);
      
      const match = text.match(/\((\d+) produits\)/);
      const count = match ? parseInt(match[1]) : 0;
      cy.log(`📊 Nombre de produits: ${count}`);
      expect(count).to.be.at.least(1);
    });
  });

  it('TC_PROD_009 - Admin peut voir les détails d\'un produit', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Vérifier qu'il y a au moins un produit
    cy.get('[data-cy="table-body"]').find('tr').should('have.length.at.least', 1);
    
    // Récupérer l'ID du premier produit
    let productId;
    cy.get('[data-cy="table-body"]').find('tr').first().invoke('attr', 'data-cy').then((attr) => {
      // data-cy="product-row-66" -> extraire "66"
      productId = attr.split('-').pop();
      cy.log(`📊 ID du premier produit: ${productId}`);
    });
    
    // Cliquer sur le bouton "Voir" du premier produit
    cy.get('[data-cy="table-body"]').find('tr').first().within(() => {
      cy.get('[data-cy^="view-product-"]').click();
    });
    
    // Vérifier que l'URL contient l'ID du produit
    cy.url().should('match', /\/products\/\d+$/);
    
    // Vérifier la présence d'éléments sur la page de détails
    cy.get('[data-cy="product-details"]').should('be.visible');
    
    // Retour à la liste
    cy.get('[data-cy="back-btn"]').click();
    cy.url().should('include', '/products');
    
    cy.log('✅ Détails du produit accessibles');
  });

  it('TC_PROD_010 - Vérifier la structure d\'une ligne produit', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Vérifier la première ligne de produit
    cy.get('[data-cy="table-body"]').find('tr').first().within(() => {
      // Vérifier que chaque colonne a un attribut data-cy
      cy.get('[data-cy^="product-name-"]').should('exist');
      cy.get('[data-cy^="product-sku-"]').should('exist');
      cy.get('[data-cy^="product-category-"]').should('exist');
      cy.get('[data-cy^="product-quantity-"]').should('exist');
      cy.get('[data-cy^="product-price-"]').should('exist');
      cy.get('[data-cy^="product-status-"]').should('exist');
      cy.get('[data-cy^="product-actions-"]').should('exist');
      
      // Vérifier les boutons d'action
      cy.get('[data-cy^="view-product-"]').should('exist');
      cy.get('[data-cy^="edit-product-"]').should('exist');
      cy.get('[data-cy^="delete-product-"]').should('exist');
    });
    
    cy.log('✅ Structure des lignes produit valide');
  });

  it('TC_PROD_011 - Admin peut modifier un produit', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Cliquer sur le bouton "Modifier" du premier produit
    cy.get('[data-cy="table-body"]').find('tr').first().within(() => {
      cy.get('[data-cy^="edit-product-"]').click();
    });
    
    // Vérifier qu'on est sur la page d'édition
    cy.url().should('include', '/products/edit');
    
    // Modifier le prix
    cy.get('[data-cy="input-price"]').clear().type('199.99');
    
    // Sauvegarder
    cy.get('[data-cy="submit-btn"]').click();
    
    // Retour à la liste
    cy.url().should('include', '/products');
    
    cy.log('✅ Produit modifié avec succès');
  });

  it('TC_PROD_012 - Admin peut supprimer un produit', () => {
    cy.get('[data-cy="sidebar-link-produits"]').click();
    
    // Créer d'abord un produit à supprimer (pour ne pas affecter les données réelles)
    cy.get('[data-cy="add-product-btn"]').click();
    cy.url().should('include', '/products/new');
    
    const deleteProductName = `À supprimer ${Date.now()}`;
    
    cy.get('form').within(() => {
      cy.get('[data-cy="input-name"]').type(deleteProductName);
      cy.get('[data-cy="input-price"]').type('10.00');
      cy.get('[data-cy="input-quantity"]').type('5');
      cy.get('[data-cy="select-category"]').select('Electronique');
      cy.get('[data-cy="submit-btn"]').click();
    });
    
    cy.url().should('include', '/products');
    cy.wait(1000);
    
    // Rechercher le produit créé
    cy.get('[data-cy="search-container"] > [data-cy="search-input"]').type(deleteProductName);
    cy.wait(500);
    
    // Supprimer le produit
    cy.get('[data-cy="table-body"]').find('tr').first().within(() => {
      cy.get('[data-cy^="delete-product-"]').click();
    });
    
    // Confirmer la suppression
    cy.get('[data-cy="delete-modal"] > .bg-white > .border-b').should('be.visible');
    cy.get('[data-cy="confirm-delete"]').click();
    
    // Attendre la mise à jour
    cy.wait(1000);
    
    // Vérifier que le produit n'est plus dans la liste
    cy.get('[data-cy="table-body"]').should('not.contain', deleteProductName);
    
    cy.log('✅ Produit supprimé avec succès');
  });
});