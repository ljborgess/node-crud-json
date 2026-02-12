const userService = require('./services/userServices');

userService.criarUsuario("Luciano", 26, "11111111111"); //realizou a funcao criar usuario aonde userService foi chamado e foi executado, importei ele em userServices

const usuarios = userService.listarUsuarios()       //foi criado uma varaivel usuario , pois preciso ter a lista inteira deles todos 
console.log(usuarios)  
//posso realizar dessa forma também
//console.log(userService.listarUsuarios())

const usuario = userService.lerUsuariosPorId(1770902202365);
console.log(usuario)