  const regras_desconto= {
    premium: [
  {
    cond: p => p.valor > 1000 && p.anosCadastro > 5,
    desconto: p => p.valor * 0.20
  },
  {
    cond: p => p.valor > 1000,
    desconto: p => p.valor * 0.15
  },
  {
    cond: p => p.valor > 500,
    desconto: p => p.valor * 0.10
  },
  {
    cond: () => true,
    desconto: p => p.valor * 0.05
  }
],

    gold: [
    {
      cond: p=>p.valor > 1000,
      desconto: p=> p.valor * 0.10
    },
    {
      cond: p=> true,
      desconto: p=> p.valor * 0.02
    },
  ]
  }

function calcularDesconto(cliente, valor) {
  const regras = regras_desconto[cliente.tipo] || [];
  const desconto_aplicado = regras.find(r => r.cond({ valor, anosCadastro: cliente.anosCadastro }));
  return desconto_aplicado ? desconto_aplicado.desconto({ valor, anosCadastro: cliente.anosCadastro }) : 0;
}


module.exports = calcularDesconto;

//  if (cliente.tipo === 'premium') {
//    if (valor > 1000) {
//      if (cliente.anosCadastro > 5) {
//      return valor * 0.20;
//  } else {
//  return valor * 0.15;
//      }
//    } else if (valor > 500) {
//      return valor * 0.10;
//    } else {
//      return valor * 0.05;
//    }
//  } else if (cliente.tipo === 'gold') {
//    if (valor > 1000) {
//      return valor * 0.10;
//    } else {
//      return valor * 0.02;
//    }
//  }
//  return 0;
