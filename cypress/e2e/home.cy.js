describe('Home page', () => {
  it('shows playlist links', () => {
    cy.visit('/');
    cy.get('h1').contains('Music Playlists');
    cy.get('ul > li').should('have.length.greaterThan', 0);
    cy.get('ul > li a, ul > li [role="link"]').should('be.visible');
  });

  it('navigates to playlist page when clicked', () => {
    cy.visit('/');
    cy.get('ul > li a, ul > li [role="link"]').first().click();
    cy.url().should('include', '/playlist/');
  });
});
