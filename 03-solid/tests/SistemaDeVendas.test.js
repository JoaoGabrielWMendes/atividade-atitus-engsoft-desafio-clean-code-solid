const { ProcessarVenda, CalcularTotal, SalvarPedido, EnviarEmail } = require("../src/SistemaDeVendas");

describe("Desafio 3: SOLID", () => {
  test("Processa venda", async () => {
    const processarVenda = new ProcessarVenda(new CalcularTotal(), new SalvarPedido(), new EnviarEmail());
    const pedido = { id: 1, clienteEmail: "a@a.com", itens: [{ preco: 1200, quantidade: 1 }] };
    const res = await processarVenda.processarVenda(pedido);
    expect(res.total).toBe(1080);
  });
});
