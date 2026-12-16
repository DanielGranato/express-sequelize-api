// Converte para número os params de rota que são ids (id, estudante_id, curso_id...).
// Params da URL chegam sempre como string; o banco espera número.
module.exports = (objetoParams) => {
  for (const propriedade in objetoParams) {
    if (/Id|id/.test(propriedade)) {
      objetoParams[propriedade] = Number(objetoParams[propriedade]);
    }
  }
  return objetoParams;
};
