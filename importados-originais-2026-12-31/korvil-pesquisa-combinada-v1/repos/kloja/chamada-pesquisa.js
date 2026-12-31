// kloja — chamada leve, sem duplicar o motor. Nicho: loja e checkout.
export function pedirPesquisa(assunto) {
  return { comando: 'pesquisa-combinada', iaPedido: 'kloja', nicho: 'loja e checkout', assunto };
}
