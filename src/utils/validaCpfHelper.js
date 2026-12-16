// Validação de CPF usada pelo model Pessoa.
// Por enquanto só confere o tamanho (11 caracteres), como na aula.
module.exports = (cpf) => {
  if (cpf.length !== 11) return false;
  return true;
};
