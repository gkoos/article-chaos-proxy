describe('Playlist page loading states', () => {
  it('shows skeleton and delayed loading indicator', () => {
    cy.visit('/playlist/1');

    // Skeleton should be visible immediately
    cy.get('.react-loading-skeleton').should('exist');

    // Delayed loading indicator should appear after ~2s
    cy.contains('Retrieving data...').should('not.exist');
    cy.wait(2100); // Wait slightly longer than proxy latency
    cy.contains('Retrieving data...').should('exist');

    // After data loads, both skeleton and indicator disappear
    cy.get('.react-loading-skeleton', { timeout: 5000 }).should('not.exist');
    cy.contains('Retrieving data...').should('not.exist');
  });
});