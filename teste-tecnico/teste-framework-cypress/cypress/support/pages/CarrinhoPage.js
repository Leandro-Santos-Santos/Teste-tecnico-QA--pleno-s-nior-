import { validarProdutos } from "./ListaProdutos";

class CarrinhoPage {
  validarAcesso() {
    cy.location("pathname").should("eq", "/cart.html");
  }

  validarProdutos(catalogo) {
    validarProdutos(catalogo, "no carrinho");
  }
}

export default new CarrinhoPage();
