describe('Pagina de Cadastro', () => {
  it('Deve lpreencher os campos de formulario corretamente para cadsstrar um novo usuario', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.contains('a', 'Cadastrar').click();
    cy.get('[data-test="submit-button"]').click();
    cy.contains('É necessário informar um endereço de email').should ('be.visible');
    cy.contains('Crie uma senha').should ('be.visible');
    cy.contains('Repita a senha criada acima').should ('be.visible')
  })
})