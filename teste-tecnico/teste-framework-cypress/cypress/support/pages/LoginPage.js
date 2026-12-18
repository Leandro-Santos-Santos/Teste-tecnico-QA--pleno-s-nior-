class LoginPage {
  acessar() {
    cy.visit("/");
  }

  entrar(usuario, senha) {
    cy.get('[data-test="username"]').type(usuario);
    cy.get('[data-test="password"]').type(senha, { log: false });
    cy.get('[data-test="login-button"]').click();
  }
}

export default new LoginPage();
