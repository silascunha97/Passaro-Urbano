export const environment = {
  // Define o ambiente como de produção.
  // Isso ativa as otimizações do Angular (ex: tree-shaking) e logs mais restritos.
  production: true,

  // URL base para o ambiente de produção.
  // Deve ser o endereço real da API em produção.
  apiUrl: 'http://localhost:3000',

  // Logs mais restritos em produção.
  logLevel: 'error' 
};