# language: pt
@carrinho @e2e @regressao @US03-R01
Funcionalidade: Adicionar todos os produtos ao carrinho
  Como cliente logado
  Quero adicionar ao carrinho cada um dos produtos da loja
  Para montar um pedido com todo o catálogo

  Contexto:
    Dado que o catálogo da loja é composto por:
      | produto                           | preco  |
      | Sauce Labs Backpack               | $29.99 |
      | Sauce Labs Bike Light             | $9.99  |
      | Sauce Labs Bolt T-Shirt           | $15.99 |
      | Sauce Labs Fleece Jacket          | $49.99 |
      | Sauce Labs Onesie                 | $7.99  |
      | Test.allTheThings() T-Shirt (Red) | $15.99 |

  @CA01 @CA02 @prioridade-alta
  Esquema do Cenário: Cada produto adicionado é contabilizado no carrinho do <usuario>
    Dado que estou logado na loja como "<usuario>"
    E que meu carrinho está vazio
    Quando adiciono um a um os produtos do catálogo, conferindo cada inclusão
    Então o carrinho deve contabilizar 6 produtos

    @smoke @positivo
    Exemplos:
      | usuario       |
      | standard_user |

    # Falha esperada: o 3º produto não é adicionado (BUG 1).
    # Quando o bug for corrigido este exemplo ficará vermelho: remova as duas tags.
    @bug_conhecido @BUG-1
    Exemplos:
      | usuario      |
      | problem_user |

  @CA03 @positivo @prioridade-alta
  Cenário: O carrinho lista todo o catálogo com os nomes e preços da loja
    Dado que estou logado na loja como "standard_user"
    E que meu carrinho contém todos os produtos do catálogo
    Quando consulto o carrinho
    Então devo ver os 6 produtos com o mesmo nome e preço da loja
