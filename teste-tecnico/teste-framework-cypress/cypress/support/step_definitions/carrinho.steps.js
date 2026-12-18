import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Cabecalho from "../pages/Cabecalho";
import CarrinhoPage from "../pages/CarrinhoPage";
import ProdutosPage from "../pages/ProdutosPage";

// Confere botão e contador a cada inclusão para a falha apontar o produto exato.
const adicionarCatalogo = (catalogo) => {
  catalogo.forEach(({ produto }, indice) => {
    ProdutosPage.adicionar(produto);
    ProdutosPage.validarProdutoAdicionado(produto);
    Cabecalho.validarContador(indice + 1, `após incluir "${produto}"`);
  });
};

Given("que o catálogo da loja é composto por:", function (tabela) {
  this.catalogo = tabela.hashes();
});

Given("que meu carrinho está vazio", () => {
  Cabecalho.validarCarrinhoVazio();
});

Given("que meu carrinho contém todos os produtos do catálogo", function () {
  ProdutosPage.validarCatalogo(this.catalogo);
  Cabecalho.validarCarrinhoVazio();
  adicionarCatalogo(this.catalogo);
});

When(
  "adiciono um a um os produtos do catálogo, conferindo cada inclusão",
  function () {
    adicionarCatalogo(this.catalogo);
  }
);

When("consulto o carrinho", () => {
  Cabecalho.abrirCarrinho();
  CarrinhoPage.validarAcesso();
});

Then("o carrinho deve contabilizar {int} produtos", (quantidade) => {
  Cabecalho.validarContador(quantidade);
});

Then(
  "devo ver os {int} produtos com o mesmo nome e preço da loja",
  function (quantidade) {
    expect(this.catalogo, "catálogo de referência").to.have.length(quantidade);
    CarrinhoPage.validarProdutos(this.catalogo);
  }
);
