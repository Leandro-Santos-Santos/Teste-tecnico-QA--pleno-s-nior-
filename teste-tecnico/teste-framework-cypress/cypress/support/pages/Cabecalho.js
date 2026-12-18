const LINK_CARRINHO = '[data-test="shopping-cart-link"]';
const CONTADOR = '[data-test="shopping-cart-badge"]';

class Cabecalho {
  abrirCarrinho() {
    cy.get(LINK_CARRINHO).click();
  }

  validarCarrinhoVazio() {
    cy.get(LINK_CARRINHO).should("be.visible");
    cy.get(CONTADOR).should("not.exist");
  }

  validarContador(quantidade, momento = "") {
    cy.get(CONTADOR).should(($contador) => {
      expect($contador.text(), `contador do carrinho ${momento}`.trim()).to.equal(
        String(quantidade)
      );
    });
  }
}

export default new Cabecalho();
