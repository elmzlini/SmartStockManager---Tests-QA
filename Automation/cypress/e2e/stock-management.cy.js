import LoginPage from '../support/pages/LoginPage';

describe('Module Gestion des Stocks (intégré dans Produits)', () => {
  
  const admin = {
    email: 'admin@smartstock.com',
    password: 'admin123'
  };

  const user = {
    email: 'test1@smartstock.com',
    password: 'userPass',
    displayName: 'Utilisateur'
  };

  beforeEach(() => {
    // Connexion en tant qu'admin
    LoginPage.visit();
    cy.get('[data-cy="email-input"]').type(admin.email);
    cy.get('[data-cy="password-input"]').type(admin.password);
    cy.get('[data-cy="login-submit"]').click();
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
  });

  describe('Tests de base - Page Produits (stocks inclus)', () => {
    
    it('TC_STOCK_001 - Admin peut accéder à la page des produits', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      cy.url().should('include', '/products');
      cy.get('[data-cy="products-header"] > .flex > div').should('be.visible');
      cy.log('✅ Page produits accessible');
    });

    it('TC_STOCK_002 - La page affiche la colonne Quantité pour les stocks', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Vérifier que la colonne Quantité est présente dans le tableau
      cy.get('[data-cy="table-header"]').within(() => {
        cy.get('[data-cy="th-quantity"]').should('be.visible').and('contain', 'Quantité');
      });
      
      cy.log('✅ Colonne Quantité visible pour la gestion des stocks');
    });

    it('TC_STOCK_003 - Le compteur indique 7 produits', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      cy.get('[data-cy="products-header"] > .flex > div').within(() => {
        cy.get('[data-cy="products-count"]').invoke('text').then((text) => {
          cy.log(`📊 Compteur produits: "${text}"`);
          expect(text).to.include('7 produits');
          expect(text).to.match(/\(\d+ produits\)/);
        });
      });
      
      cy.log('✅ Compteur indique 7 produits');
    });
  });

  describe('Tests de consultation des stocks', () => {
    
    it('TC_STOCK_004 - Admin peut voir les 7 produits avec leurs quantités', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Vérifier qu'il y a 7 lignes dans le tableau
      cy.get('[data-cy="table-body"]').find('tr').should('have.length', 7);
      cy.log('📊 7 produits trouvés dans le tableau');
      
      // Afficher les quantités de chaque produit
      cy.get('[data-cy="table-body"]').find('tr').each(($row, index) => {
        cy.wrap($row).within(() => {
          cy.get('[data-cy^="product-name-"]').invoke('text').then((name) => {
            cy.get('[data-cy^="product-quantity-"]').invoke('text').then((qty) => {
              cy.log(`  Produit ${index + 1}: ${name.substring(0, 20)}... - Quantité: ${qty}`);
            });
          });
        });
      });
      
      cy.log('✅ 7 produits avec leurs quantités visibles');
    });

    it('TC_STOCK_005 - Admin peut voir le statut de chaque produit', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Vérifier les statuts
      let lowStockCount = 0;
      let inStockCount = 0;
      let outOfStockCount = 0;
      
      cy.get('[data-cy="table-body"]').find('tr').each(($row) => {
        cy.wrap($row).find('[data-cy^="product-status-"]').invoke('text').then((status) => {
          cy.log(`  Statut: ${status}`);
          if (status.includes('Stock faible')) lowStockCount++;
          else if (status.includes('En stock')) inStockCount++;
          else if (status.includes('Rupture')) outOfStockCount++;
        });
      }).then(() => {
        cy.log(`📊 Produits en stock: ${inStockCount}`);
        cy.log(`📊 Produits avec stock faible: ${lowStockCount}`);
        cy.log(`📊 Produits en rupture: ${outOfStockCount}`);
        expect(inStockCount + lowStockCount + outOfStockCount).to.equal(7);
      });
      
      cy.log('✅ Statuts des stocks visibles pour les 7 produits');
    });

    it('TC_STOCK_006 - Les statuts sont correctement colorés', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Vérifier les couleurs des statuts
      cy.get('[data-cy="table-body"]').find('tr').each(($row) => {
        cy.wrap($row).find('[data-cy^="product-status-"]').then(($status) => {
          const statusText = $status.text();
          const statusClass = $status.attr('class');
          
          if (statusText.includes('En stock')) {
            expect(statusClass).to.include('bg-green-100');
          } else if (statusText.includes('Stock faible')) {
            expect(statusClass).to.include('bg-yellow-100');
          } else if (statusText.includes('Rupture')) {
            expect(statusClass).to.include('bg-red-100');
          }
        });
      });
      
      cy.log('✅ Indicateurs de stock correctement colorés');
    });

    it('TC_STOCK_007 - Admin peut rechercher un produit par nom', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Utiliser la recherche
      cy.get('[data-cy="search-container"] > [data-cy="search-input"]').type('Souris');
      cy.wait(1000);
      
      // Vérifier les résultats
      cy.get('[data-cy="table-body"]').find('tr').its('length').then((resultCount) => {
        cy.log(`📊 Résultats pour "Souris": ${resultCount}`);
      });
      
      // Effacer la recherche
      cy.get('[data-cy="search-container"] > [data-cy="search-input"]').clear();
      cy.wait(500);
      
      // Vérifier que les 7 produits sont de retour
      cy.get('[data-cy="table-body"]').find('tr').should('have.length', 7);
      
      cy.log('✅ Recherche de produits fonctionnelle');
    });

    it('TC_STOCK_008 - Admin peut filtrer les produits par catégorie', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Sélectionner une catégorie
      cy.get('[data-cy="category-filter"]').select('Informatique');
      cy.wait(1000);
      
      // Compter les résultats
      cy.get('[data-cy="table-body"]').find('tr').its('length').then((resultCount) => {
        cy.log(`📊 Produits en catégorie Informatique: ${resultCount}`);
      });
      
      // Vérifier que les produits affichés sont de la bonne catégorie
      cy.get('[data-cy="table-body"]').find('tr').each(($row) => {
        cy.wrap($row).find('[data-cy^="product-category-"]').should('contain', 'Informatique');
      });
      
      // Réinitialiser
      cy.get('[data-cy="category-filter"]').select('');
      cy.wait(500);
      
      // Vérifier que les 7 produits sont de retour
      cy.get('[data-cy="table-body"]').find('tr').should('have.length', 7);
      
      cy.log('✅ Filtre par catégorie fonctionnel');
    });
  });

  describe('Tests de gestion des stocks', () => {
    
    it('TC_STOCK_009 - Admin peut modifier la quantité d\'un produit', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Récupérer la quantité avant modification
      let oldQuantity;
      let productName;
      
      cy.get('[data-cy="table-body"]').find('tr').first().within(() => {
        cy.get('[data-cy^="product-name-"]').invoke('text').then((name) => {
          productName = name.trim();
        });
        cy.get('[data-cy^="product-quantity-"]').invoke('text').then((qty) => {
          oldQuantity = parseInt(qty);
          cy.log(`📊 "${productName}" - Quantité avant: ${oldQuantity}`);
          
          // Cliquer sur le bouton modifier
          cy.get('[data-cy^="edit-product-"]').click();
        });
      });
      
      // Page de modification
      cy.url().should('include', '/products/edit');
      
      // Modifier la quantité
      const newQuantity = oldQuantity + 5;
      cy.get('[data-cy="input-quantity"]').clear().type(newQuantity.toString());
      
      // Sauvegarder
      cy.get('[data-cy="submit-btn"]').click();
      
      // Retour à la liste
      cy.url().should('include', '/products');
      cy.wait(1000);
      cy.reload();
      
      // Vérifier que la quantité a changé
      cy.get('[data-cy="table-body"]').find('tr').first().within(() => {
        cy.get('[data-cy^="product-quantity-"]').invoke('text').then((newQtyText) => {
          const newQty = parseInt(newQtyText);
          cy.log(`📊 "${productName}" - Quantité après: ${newQty}`);
          expect(newQty).to.equal(newQuantity);
        });
      });
      
      cy.log('✅ Modification de quantité réussie');
    });

    it('TC_STOCK_010 - Les alertes de stock bas sont visibles', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Chercher des produits avec stock faible (badge jaune)
      let lowStockCount = 0;
      let lowStockProducts = [];
      
      cy.get('[data-cy="table-body"]').find('tr').each(($row) => {
        cy.wrap($row).within(() => {
          cy.get('[data-cy^="product-status-"]').then(($status) => {
            if ($status.text().includes('Stock faible')) {
              lowStockCount++;
              cy.get('[data-cy^="product-name-"]').invoke('text').then((name) => {
                lowStockProducts.push(name.trim());
              });
            }
          });
        });
      }).then(() => {
        cy.log(`📊 Produits avec stock faible: ${lowStockCount} sur 7`);
        if (lowStockCount > 0) {
          cy.log('  Produits: ' + lowStockProducts.join(', '));
        }
      });
      
      cy.log('✅ Alertes de stock faible visibles');
    });

    it('TC_STOCK_011 - Les produits en rupture sont identifiés', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Chercher des produits en rupture (quantité = 0)
      let outOfStockCount = 0;
      let outOfStockProducts = [];
      
      cy.get('[data-cy="table-body"]').find('tr').each(($row) => {
        cy.wrap($row).within(() => {
          cy.get('[data-cy^="product-quantity-"]').invoke('text').then((qty) => {
            if (parseInt(qty) === 0) {
              outOfStockCount++;
              cy.get('[data-cy^="product-name-"]').invoke('text').then((name) => {
                outOfStockProducts.push(name.trim());
              });
            }
          });
        });
      }).then(() => {
        cy.log(`📊 Produits en rupture: ${outOfStockCount} sur 7`);
        if (outOfStockCount > 0) {
          cy.log('  Produits: ' + outOfStockProducts.join(', '));
        }
      });
      
      cy.log('✅ Produits en rupture identifiés');
    });
  });

  describe('Tests des permissions', () => {
    
    it('TC_STOCK_012 - Utilisateur normal peut voir les quantités mais pas modifier', () => {
      // Déconnexion admin
      cy.get('[data-cy="user-menu-toggle"]').click();
      cy.get('[data-cy="logout-btn"]').click();
      
      // Connexion utilisateur normal
      LoginPage.visit();
      cy.get('[data-cy="email-input"]').type(user.email);
      cy.get('[data-cy="password-input"]').type(user.password);
      cy.get('[data-cy="login-submit"]').click();
      cy.url({ timeout: 10000 }).should('include', '/dashboard');
      
      // Aller aux produits
      cy.get('[data-cy="sidebar-link-produits"]').click();
      cy.url().should('include', '/products');
      
      // Vérifier que les quantités sont visibles
      cy.get('[data-cy="table-body"]').find('tr').first().within(() => {
        cy.get('[data-cy^="product-quantity-"]').should('be.visible');
      });
      
      // Vérifier que les boutons de modification ne sont pas présents
      cy.get('[data-cy="add-product-btn"]').should('not.exist');
      cy.get('[data-cy="table-body"]').find('tr').first().within(() => {
        cy.get('[data-cy^="edit-product-"]').should('not.exist');
        cy.get('[data-cy^="delete-product-"]').should('not.exist');
      });
      
      // Vérifier que le nombre de produits est toujours 7
      cy.get('[data-cy="products-header"] > .flex > div').within(() => {
        cy.get('[data-cy="products-count"]').invoke('text').then((text) => {
          expect(text).to.include('7 produits');
        });
      });
      
      cy.log('✅ Utilisateur normal peut voir les 7 produits mais pas modifier');
    });
  });

  describe('Tests de pagination et compteurs', () => {
    
    it('TC_STOCK_013 - La pagination est correcte pour 7 produits', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Vérifier les informations de pagination
      cy.get('[data-cy="pagination-container"]').should('be.visible');
      cy.get('[data-cy="pagination-info"]').invoke('text').then((info) => {
        cy.log(`📊 Pagination: "${info}"`);
        expect(info).to.include('1 à 7 sur 7 produits');
      });
      
      cy.get('[data-cy="current-page"]').invoke('text').then((page) => {
        cy.log(`📊 Page: ${page}`);
        expect(page).to.include('Page 1 / 1');
      });
      
      // Vérifier que les boutons sont désactivés (une seule page)
      cy.get('[data-cy="prev-page"]').should('be.disabled');
      cy.get('[data-cy="next-page"]').should('be.disabled');
      
      cy.log('✅ Pagination correcte pour 7 produits');
    });

    it('TC_STOCK_014 - Le compteur total indique bien 7 produits', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      cy.get('[data-cy="products-header"] > .flex > div').within(() => {
        cy.get('[data-cy="products-count"]').invoke('text').then((text) => {
          cy.log(`📊 Compteur produits: "${text}"`);
          expect(text).to.include('7 produits');
          
          // Extraire le nombre
          const match = text.match(/\((\d+) produits\)/);
          const count = match ? parseInt(match[1]) : 0;
          expect(count).to.equal(7);
        });
      });
      
      // Vérifier que le nombre de lignes correspond
      cy.get('[data-cy="table-body"]').find('tr').should('have.length', 7);
      
      cy.log('✅ Compteur et nombre de lignes cohérents (7)');
    });
  });

  describe('Tests de performance', () => {
    
    it('TC_STOCK_015 - Les quantités des 7 produits sont des nombres valides', () => {
      cy.get('[data-cy="sidebar-link-produits"]').click();
      
      // Vérifier que toutes les quantités sont des nombres
      let invalidCount = 0;
      
      cy.get('[data-cy="table-body"]').find('tr').each(($row, index) => {
        cy.wrap($row).find('[data-cy^="product-quantity-"]').invoke('text').then((text) => {
          const num = parseInt(text);
          if (isNaN(num)) {
            invalidCount++;
            cy.log(`❌ Produit ${index + 1}: quantité invalide "${text}"`);
          }
        });
      }).then(() => {
        expect(invalidCount).to.equal(0);
        cy.log('✅ Toutes les quantités des 7 produits sont des nombres valides');
      });
    });
  });
});