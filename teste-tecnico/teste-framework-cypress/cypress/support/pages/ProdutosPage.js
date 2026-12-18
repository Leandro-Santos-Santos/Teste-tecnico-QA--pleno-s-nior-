import { ITEM, encontrarItem, validarProdutos } from "./ListaProdutos";

const idDoProduto = (produto) => produto.replace(/\s+/g, "-").toLowerCase();

class ProdutosPage {
  validarAcesso() {
    cy.location("pathname").should("eq", "/inventory.html");
  }

  validarCatalogo(catalogo) {
    validarProdutos(catalogo, "na loja");
  }

  adicionar(produto) {
    cy.get(`[data-test="add-to-cart-${idDoProduto(produto)}"]`).click();
  }

  validarProdutoAdicionado(produto) {
    cy.get(ITEM).should(($itens) => {
      const botao = encontrarItem($itens, produto).querySelector("button");
      expect(
        botao.textContent,
        `botão do produto "${produto}" após a inclusão`
      ).to.equal("Remove");
    });
  }
}

export default new ProdutosPage();
