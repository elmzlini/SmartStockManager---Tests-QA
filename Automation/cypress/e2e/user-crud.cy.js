import LoginPage from '../support/pages/LoginPage';

describe('Module Gestion des Utilisateurs', () => {
  
  const admin = {
    email: 'admin@smartstock.com',
    password: 'admin123'
  };

  const testUser = {
    firstName: 'Test',
    lastName: 'User',
    email: `testuser.${Date.now()}@test.com`,
    password: 'Test@1234',
    role: 'user'
  };

  beforeEach(() => {
    // Connexion en tant qu'admin
    LoginPage.visit();
    cy.get('[data-cy="email-input"]').type(admin.email);
    cy.get('[data-cy="password-input"]').type(admin.password);
    cy.get('[data-cy="login-submit"]').click();
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
  });

  describe('Tests d\'accès à la gestion des utilisateurs', () => {
    
    it('TC_USER_001 - Admin peut accéder à la page des utilisateurs', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      cy.url().should('include', '/users');
      cy.get('[data-cy="users-header"] > .flex > div').should('be.visible');
      cy.get('[data-cy="users-title"]').should('contain', 'Utilisateurs');
      cy.get('[data-cy="add-user-btn"]').should('be.visible');
      cy.log('✅ Page utilisateurs accessible');
    });

    it('TC_USER_002 - La page des utilisateurs affiche tous les éléments', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      // Vérifier le titre
      cy.get('[data-cy="users-title"]').should('be.visible');
      
      // Vérifier le bouton d'ajout
      cy.get('[data-cy="add-user-btn"]').should('be.visible');
      
      // Vérifier la recherche
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').should('be.visible');
      
      // Vérifier les en-têtes du tableau
      cy.get('[data-cy="table-header"]').within(() => {
        cy.contains('Utilisateur').should('be.visible');
        cy.contains('Rôle').should('be.visible');
        cy.contains('Statut').should('be.visible');
        cy.contains('Inscrit le').should('be.visible');
        cy.contains('Actions').should('be.visible');
      });
      
      // Vérifier le tableau
      cy.get('[data-cy="users-table"]').should('be.visible');
      
      cy.log('✅ Tous les éléments de la page utilisateurs sont présents');
    });

    it('TC_USER_003 - Le tableau des utilisateurs a les bonnes colonnes', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      cy.get('[data-cy="table-header"]').within(() => {
        cy.contains('Utilisateur').should('be.visible');
        cy.contains('Rôle').should('be.visible');
        cy.contains('Statut').should('be.visible'); 
        cy.contains('Inscrit le').should('be.visible');
        cy.contains('Actions').should('be.visible');
      });
      
      cy.log('✅ En-têtes du tableau utilisateurs corrects');
    });
  });

  describe('Tests de création d\'utilisateurs', () => {
    
    it('TC_USER_004 - Admin peut créer un nouvel utilisateur', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      // Cliquer sur le bouton d'ajout
      cy.get('[data-cy="add-user-btn"]').click();
      
      // ✅ Vérifier que le modal s'ouvre
      cy.get('[data-cy="user-modal"]').should('be.visible');
      cy.get('[data-cy="modal-title"]').should('contain', 'Nouvel utilisateur');
      
      // ✅ Remplir le formulaire dans le modal
      cy.get('[data-cy="user-form"]').within(() => {
        cy.get('[data-cy="input-firstname"]').type(testUser.firstName);
        cy.get('[data-cy="input-lastname"]').type(testUser.lastName);
        cy.get('[data-cy="input-email"]').clear().type(testUser.email);
        cy.get('[data-cy="input-password"]').clear().type(testUser.password);
        cy.get('[data-cy="select-role"]').select(testUser.role);
        
        // Optionnel: décocher "Compte actif" si nécessaire
        // cy.get('[data-cy="checkbox-active"]').uncheck();
        
        // Soumettre le formulaire
        cy.get('[data-cy="submit-btn"]').click();
      });
      
      // ✅ Le modal devrait se fermer après soumission
      cy.get('[data-cy="user-modal"]').should('not.exist');
      
      // Attendre la mise à jour
      cy.wait(2000);
      
      // Rechercher le nouvel utilisateur
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').type(testUser.email);
      cy.wait(1000);
      
      // Vérifier sa présence dans le tableau
      cy.get('[data-cy="users-table"]').should('contain', testUser.email);
      cy.get('[data-cy="users-table"]').should('contain', `${testUser.firstName} ${testUser.lastName}`);
      
      cy.log(`✅ Utilisateur ${testUser.email} créé avec succès`);
    });

    it('TC_USER_005 - Admin peut créer un utilisateur avec tous les champs', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      const completeUser = {
        firstName: 'Complete',
        lastName: 'User',
        email: `complete.${Date.now()}@test.com`,
        password: 'Complete@1234',
        phone: '0612345678',
        role: 'staff'
      };
      
      cy.get('[data-cy="add-user-btn"]').click();
      cy.get('[data-cy="user-modal"]').should('be.visible');
      
      cy.get('[data-cy="user-form"]').within(() => {
        cy.get('[data-cy="input-firstname"]').type(completeUser.firstName);
        cy.get('[data-cy="input-lastname"]').type(completeUser.lastName);
        cy.get('[data-cy="input-email"]').clear().type(completeUser.email);
        cy.get('[data-cy="input-password"]').clear().type(completeUser.password);
        cy.get('[data-cy="input-phone"]').type(completeUser.phone);
        cy.get('[data-cy="select-role"]').select(completeUser.role);
        cy.get('[data-cy="checkbox-active"]').check();
        cy.get('[data-cy="submit-btn"]').click();
      });
      
      cy.get('[data-cy="user-modal"]').should('not.exist');
      cy.wait(1000);
      
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').type(completeUser.email);
      cy.wait(500);
      
      cy.get('[data-cy="users-table"]').should('contain', completeUser.email);
      
      cy.log(`✅ Utilisateur complet créé avec succès`);
    });

    it('TC_USER_006 - Admin peut annuler la création d\'un utilisateur', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      cy.get('[data-cy="add-user-btn"]').click();
      cy.get('[data-cy="user-modal"]').should('be.visible');
      
      // Cliquer sur Annuler
      cy.get('[data-cy="cancel-btn"]').click();
      
      // Le modal devrait se fermer
      cy.get('[data-cy="user-modal"]').should('not.exist');
      
      cy.log('✅ Annulation de création fonctionnelle');
    });
  });

  describe('Tests de recherche et filtres', () => {
    
    it('TC_USER_007 - Admin peut rechercher un utilisateur par email', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').type(admin.email);
      cy.wait(1000);
      
      cy.get('[data-cy="users-table"]').should('contain', admin.email);
      
      cy.log('✅ Recherche par email fonctionnelle');
    });

    it('TC_USER_008 - Recherche sans résultat affiche un message', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      const uniqueEmail = `nonexistent.${Date.now()}@test.com`;
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').type(uniqueEmail);
      cy.wait(1000);
      
      cy.get('[data-cy="no-results"]').should('be.visible');
      
      cy.log('✅ Message "aucun résultat" affiché');
    });
  });

  describe('Tests de modification d\'utilisateurs', () => {
    
    it('TC_USER_009 - Admin peut modifier un utilisateur', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      // Créer d'abord un utilisateur à modifier
      const editUserEmail = `edit.${Date.now()}@test.com`;
      
      cy.get('[data-cy="add-user-btn"]').click();
      cy.get('[data-cy="user-modal"]').should('be.visible');
      
      cy.get('[data-cy="user-form"]').within(() => {
        cy.get('[data-cy="input-firstname"]').type('À');
        cy.get('[data-cy="input-lastname"]').type('Modifier');
        cy.get('[data-cy="input-email"]').clear().type(editUserEmail);
        cy.get('[data-cy="input-password"]').clear().type('Edit@1234');
        cy.get('[data-cy="select-role"]').select('user');
        cy.get('[data-cy="submit-btn"]').click();
      });
      
      cy.get('[data-cy="user-modal"]').should('not.exist');
      cy.wait(1000);
      
      // Rechercher l'utilisateur
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').type(editUserEmail);
      cy.wait(500);
      
      // Cliquer sur modifier (à adapter selon votre implémentation)
      // Si vous avez un bouton d'édition qui ouvre le modal
      cy.get('[data-cy="edit-user-btn"]').first().click();
      
      // Vérifier que le modal s'ouvre avec les données
      cy.get('[data-cy="user-modal"]').should('be.visible');
      cy.get('[data-cy="modal-title"]').should('contain', 'Modifier');
      
      // Modifier les informations
      cy.get('[data-cy="user-form"]').within(() => {
        cy.get('[data-cy="input-firstname"]').clear().type('NomModifié');
        cy.get('[data-cy="select-role"]').select('staff');
        cy.get('[data-cy="submit-btn"]').click();
      });
      
      cy.get('[data-cy="user-modal"]').should('not.exist');
      cy.wait(1000);
      
      // Vérifier les modifications
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').clear().type(editUserEmail);
      cy.wait(500);
      
      cy.get('[data-cy="users-table"]').should('contain', 'NomModifié');
      
      cy.log('✅ Utilisateur modifié avec succès');
    });
  });

  describe('Tests de suppression d\'utilisateurs', () => {
    
    it('TC_USER_010 - Admin peut supprimer un utilisateur', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      
      // Créer un utilisateur à supprimer
      const deleteUserEmail = `delete.${Date.now()}@test.com`;
      
      cy.get('[data-cy="add-user-btn"]').click();
      cy.get('[data-cy="user-modal"]').should('be.visible');
      
      cy.get('[data-cy="user-form"]').within(() => {
        cy.get('[data-cy="input-firstname"]').type('À');
        cy.get('[data-cy="input-lastname"]').type('Supprimer');
        cy.get('[data-cy="input-email"]').clear().type(deleteUserEmail);
        cy.get('[data-cy="input-password"]').clear().type('Delete@1234');
        cy.get('[data-cy="select-role"]').select('user');
        cy.get('[data-cy="submit-btn"]').click();
      });
      
      cy.get('[data-cy="user-modal"]').should('not.exist');
      cy.wait(1000);
      
      // Rechercher l'utilisateur
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').type(deleteUserEmail);
      cy.wait(500);
      
      // Cliquer sur supprimer 
      cy.get('[data-cy="delete-user-20"]').click();
      
      // Vérifier la confirmation
      cy.get('[data-cy="confirm-dialog"]').should('be.visible');
      cy.get('[data-cy="confirm-yes"]').click();
      
      // Attendre la mise à jour
      cy.wait(1000);
      
      // Vérifier que l'utilisateur n'est plus dans la liste
      cy.get('[data-cy="search-section"] > .relative > [data-cy="search-input"]').clear().type(deleteUserEmail);
      cy.wait(500);
      
      cy.get('[data-cy="no-results"]').should('be.visible');
      
      cy.log('✅ Utilisateur supprimé avec succès');
    });
  });

  describe('Tests de validation', () => {
    
    it('TC_USER_011 - Validation des champs requis', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      cy.get('[data-cy="add-user-btn"]').click();
      cy.get('[data-cy="user-modal"]').should('be.visible');
      
      // Soumettre sans remplir
      cy.get('[data-cy="submit-btn"]').click();
      
      // Vérifier les messages d'erreur HTML5
      cy.get('[data-cy="input-email"]').then($input => {
        expect($input[0].validationMessage).to.not.be.empty;
      });
      
      cy.log('✅ Validation des champs requis');
    });

    it('TC_USER_012 - Email unique', () => {
      cy.get('[data-cy="sidebar-link-utilisateurs"]').click();
      cy.get('[data-cy="add-user-btn"]').click();
      cy.get('[data-cy="user-modal"]').should('be.visible');
      
      // Essayer de créer avec l'email admin qui existe déjà
      cy.get('[data-cy="user-form"]').within(() => {
        cy.get('[data-cy="input-firstname"]').type('Duplicate');
        cy.get('[data-cy="input-lastname"]').type('User');
        cy.get('[data-cy="input-email"]').clear().type(admin.email);
        cy.get('[data-cy="input-password"]').clear().type('Test@1234');
        cy.get('[data-cy="select-role"]').select('user');
        cy.get('[data-cy="submit-btn"]').click();
      });
      
      // Vérifier le message d'erreur
      cy.get('[data-cy="error-message"]').should('be.visible');
      
      cy.log('✅ Validation email unique');
    });
  });
});