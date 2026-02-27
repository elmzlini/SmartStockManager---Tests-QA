const { defineConfig } = require('cypress');

module.exports = defineConfig({
  projectId: "j14uu6",
  e2e: {
    baseUrl: 'http://localhost:3000',
    viewportWidth: 1280,
    viewportHeight: 720,
    experimentalSessionAndOrigin: true,
    
    
    env: {
      adminEmail: 'admin@smartstock.com',
      adminPassword: 'admin123',
      userEmail: 'Test@smartstock.com',
      userPassword: 'admin123'
    },
    
    setupNodeEvents(on, config) {
      // Pour nettoyer les sessions entre les tests
      on('task', {
        clearAuth: () => {
          const fs = require('fs');
          const path = require('path');
          const sessionPath = path.join(__dirname, 'cypress/sessions');
          
          if (fs.existsSync(sessionPath)) {
            fs.rmSync(sessionPath, { recursive: true, force: true });
          }
          
          return null;
        }
      });
    },
  },
});