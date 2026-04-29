/**
 * ❌ OTIMIZAÇÃO O(n²) para O(n)
 */

function encontrarProdutosComuns(listaA, listaB) {
  const setA = new Set(listaA);
  const comuns = listaB.filter(item => setA.has(item));
  return comuns;
}

module.exports = encontrarProdutosComuns;

//  const comuns = [];
//  for (let i = 0; i < listaA.length; i++) {
//    for (let j = 0; j < listaB.length; j++) {
//      if (listaA[i] === listaB[j]) {
//        comuns.push(listaA[i]);
//      }
//    }
//  }
//  return comuns;