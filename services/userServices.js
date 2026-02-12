const fs = require('fs'); // conversa com o disco , ele acessa o HD e tudo mais
const { json } = require('stream/consumers');

const conteudo = fs.readFileSync('./database.json', 'utf-8')// le o arquivo linha por linha
const dados = JSON.parse(conteudo) //banco de memorio ,tranforma o texto em objeto javascript  
                                    //dados = {
                                    // usuarios: []
                                    //}

function criarUsuario(nome,idade,cpf){
  const id = Date.now();
  const novoUsuario = {
    id,
    nome,
    idade,
    cpf
  }
  dados.usuarios.push(novoUsuario)
  fs.writeFileSync('./database.json',JSON.stringify(dados,null,2))
    //grava o arquivo -- onde salvar ---- transforma obeto JS em texto json ------ so fomatacao bonita do arquivo
}

function listarUsuarios(){
  const conteudo = fs.readFileSync('./database.json','utf-8') // leo e salvou todos os usuarios dentro de conteudo
  const dados = JSON.parse(conteudo) // tranformou em objeto JS novamente 
  return dados.usuarios  // retornou para os dados da base
  


}

function lerUsuariosPorId(id){
    const usuario = dados.usuarios.find((user)=> user.id === id);
  return usuario;

}
module.exports = {
  criarUsuario,
  listarUsuarios,
  lerUsuariosPorId
}