const ITEM = '[data-test="inventory-item"]';
const NOME = '[data-test="inventory-item-name"]';
const PRECO = '[data-test="inventory-item-price"]';

// A loja e o carrinho exibem os produtos com a mesma estrutura.
export const lerProdutos = ($itens) =>
  [...$itens].map((item) => ({
    produto: item.querySelector(NOME).textContent,
    preco: item.querySelector(PRECO).textContent,
  }));

export const validarProdutos = (esperados, local) => {
  cy.get(ITEM).should(($itens) => {
    expect(lerProdutos($itens), `produtos exibidos ${local}`).to.have.deep.members(
      esperados
    );
  });
};

export const encontrarItem = ($itens, produto) =>
  [...$itens].find((item) => item.querySelector(NOME).textContent === produto);

export { ITEM };
