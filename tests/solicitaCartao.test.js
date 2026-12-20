// ==========================================
// IDENTIFICAÇÃO DO GRUPO
// ==========================================

// Informe o número do grupo:
const grupo = "GRUPO 08";

// Informe os nomes completos dos integrantes:
const integrantes = [
  "Pablo Henrique Lima de Araujo",
  "Sarah Oliveira Lucas Diógenes",
  "Saulo Victo Soares",
  "Vinicius Tabosa dos Santos"
];

console.log(`Executando testes do ${grupo}`);
console.log(`Integrantes: ${integrantes.join(", ")}`);

// ==========================================
// TESTES AUTOMATIZADOS
// ==========================================

const solicitaCartao = require('../src/solicitaCartao');
const consultaCliente = require('../src/consultaCliente');
const { faker } = require('@faker-js/faker')

jest.mock('../src/consultaCliente');

describe('Validação da idade', () => {
  let nome = faker.person.fullName();
  let cpf = faker.number.int({min: 1});
  

  test('Verificar se uma solicitação com idade inferior a 18 anos provoca a exceção esperada.', () => {
    expect(() => solicitaCartao.solicitarCartao(nome, 17, cpf, 0)).toThrow();
  });

  test('Verificar se uma solicitação com idade não inteira provoca a exceção esperada.', () => {
    expect(() => solicitaCartao.solicitarCartao(nome, 18.2, cpf, 0))
  });

  test('Verificar se a consulta de inadimplência não é executada quando a idade é inválida.', () => {
    expect(() => solicitaCartao.solicitarCartao(nome, 17, cpf, 0)).toThrow();
    expect(consultaCliente.consultarInadimplencia(cpf)).not.toBeDefined();
  });

  test('Verificar se uma solicitação com idade igual a 18 anos pode prosseguir para a análise.', () => {
    const cliente = solicitaCartao.solicitarCartao(nome, 19, cpf, 100);
    expect(consultaCliente.consultarInadimplencia).toHaveBeenCalled();
  });
});

describe ('Consulta de inadimplência', () => {
  expect(() => {});
});

describe ('Análise da renda', () => {
  expect(() => {});
});

describe('Retorno da função', () => {
  const nome = faker.person.fullName();
  const cpf = faker.number.int({ min: 1 });

  beforeEach(() => {
    jest.clearAllMocks();
    consultaCliente.consultarInadimplencia.mockReturnValue(false);
  });

  test('Verificar se o objeto retornado contém os campos obrigatórios.', () => {
    const resultado = solicitaCartao.solicitarCartao(nome, 30, cpf, 3000);

    expect(resultado).toHaveProperty('nome');
    expect(resultado).toHaveProperty('modalidade');
    expect(resultado).toHaveProperty('limite');
    expect(resultado).toHaveProperty('motivo');
  });

  test('Verificar se os espaços em branco no início e no final do nome são removidos.', () => {
    const nomeComEspacos = `  ${nome}  `;

    const resultado = solicitaCartao.solicitarCartao(
      nomeComEspacos,
      30,
      cpf,
      3000
    );

    expect(resultado.nome).toBe(nome);
  });
});
