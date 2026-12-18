import { After, Before } from "@badeball/cypress-cucumber-preprocessor";
import bugsConhecidos from "../dados/bugsConhecidos";

// Falha esperada: o cenário @bug_conhecido passa somente se falhar com o erro do
// bug. Se chegar ao fim sem falhar, reprova para avisar que o bug foi corrigido.
Before({ tags: "@bug_conhecido" }, ({ pickle }) => {
  const bug = pickle.tags.map(({ name }) => name).find((tag) => bugsConhecidos[tag]);
  if (!bug) {
    throw new Error("Cenário @bug_conhecido sem tag registrada em bugsConhecidos.js.");
  }

  cy.on("fail", (erro) => {
    if (erro.message.includes(bugsConhecidos[bug])) {
      Cypress.log({ name: "falha esperada", message: `${bug}: ${erro.message}` });
      return false;
    }
    throw erro;
  });
});

After({ tags: "@bug_conhecido" }, () => {
  throw new Error(
    "O cenário @bug_conhecido não falhou: o bug parece corrigido. Remova as tags do exemplo."
  );
});
