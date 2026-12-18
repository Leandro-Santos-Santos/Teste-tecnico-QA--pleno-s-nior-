import { Given } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/LoginPage";
import ProdutosPage from "../pages/ProdutosPage";

Given("que estou logado na loja como {string}", (usuario) => {
  cy.env(["SAUCE_PASSWORD"], { log: false }).then(({ SAUCE_PASSWORD }) => {
    if (!SAUCE_PASSWORD) {
      throw new Error("Defina a variável de ambiente SAUCE_PASSWORD.");
    }
    LoginPage.acessar();
    LoginPage.entrar(usuario, SAUCE_PASSWORD);
  });
  ProdutosPage.validarAcesso();
});
