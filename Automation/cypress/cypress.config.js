const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000', // À ajuster selon votre app
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    video: true,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: true,
    
    setupNodeEvents(on, config) {
      // Charger les variables d'environnement
      config.env = {
        ...config.env,
        apiUrl: process.env.API_URL || 'http://localhost:3001/api',
        authToken: process.env.AUTH_TOKEN || ''
      };
      
      return config;
    }
  },
  
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true
  }
});