// Importamos la función de definición de configuración de Cypress
const { defineConfig } = require("cypress");

// Exportamos la configuración para que Cypress la lea al iniciar
module.exports = defineConfig({
  e2e: {
    // Definimos dónde se guardarán nuestras pruebas de extremo a extremo (End-to-End)
    specPattern: "cypress/e2e/**/*.cy.js",
    setupNodeEvents(on, config) {
      // Aquí se pueden configurar plugins de Node en el futuro si es necesario
    },
  },
});