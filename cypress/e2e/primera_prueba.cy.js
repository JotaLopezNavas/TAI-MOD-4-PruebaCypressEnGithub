// 'describe' agrupa un conjunto de pruebas relacionadas
describe('Mi Primera Prueba en Codespaces', () => {
  
  // 'it' define un caso de prueba individual y específico
  it('Debería cargar correctamente una página web', () => {
    
    // cy.visit le dice al navegador virtual que navegue a una URL
    cy.visit('https://example.cypress.io');
    
    // cy.contains busca si el texto indicado está visible en la pantalla
    cy.contains('Kitchen Sink');

    // 📸 cy.screenshot toma una captura de pantalla manualmente en este preciso instante
    // Esto creará una imagen dentro de la carpeta cypress/screenshots/
    cy.screenshot('evidencia-pagina-correcta');
  });
});