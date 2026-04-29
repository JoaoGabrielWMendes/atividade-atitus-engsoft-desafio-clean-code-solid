class ProcessarVenda {
  constructor(calcularTotal, salvarPedido, enviarEmail) {
    this.calcularTotal = calcularTotal;
    this.salvarPedido = salvarPedido;
    this.enviarEmail = enviarEmail;
  }

  async processarVenda(pedido) {
    if (!pedido.itens || pedido.itens.length === 0) {
      throw new Error("Pedido sem itens");
    }

    const total = this.calcularTotal.calcularTotal(pedido.itens);

    const pedidoProcessado = {
      ...pedido,
      total,
      status: "pago"
    };

    await this.salvarPedido.salvarPedido(pedidoProcessado);
    await this.enviarEmail.enviarEmail(pedido.clienteEmail);

    return pedidoProcessado;
  }
}

class CalcularTotal {
  calcularTotal(itens) {
    let total = 0;
    for (const item of itens) total += item.preco * item.quantidade;
    return total > 1000 ? total * 0.9 : total;
  }
}

class SalvarPedido {
  async salvarPedido(pedido) {
    console.log(`Salvando pedido ${pedido.id}...`);
  }
}

class EnviarEmail {
  async enviarEmail(clienteEmail) {
    console.log(`Enviando e-mail para ${clienteEmail}...`);
  }
}


//class SistemaDeVendas {
//  async processarVenda(pedido) {
//    if (!pedido.itens || pedido.itens.length === 0) throw new Error("Pedido sem itens");
    
//    let total = 0;
//    for (const item of pedido.itens) total += item.preco * item.quantidade;
//    if (total > 1000) total *= 0.9;

//    console.log(`Salvando pedido ${pedido.id}...`);
//    console.log(`Enviando e-mail para ${pedido.clienteEmail}...`);
    
//    return { ...pedido, total, status: "pago" };
//  }
// }

module.exports = { ProcessarVenda, CalcularTotal, SalvarPedido, EnviarEmail };
