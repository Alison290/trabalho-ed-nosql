const mongoose = require('mongoose');

//ponha sua string do mongoDB
//lembrar de rodar o npm install prompt-sync
//lembrar de rodar o npm install mongoose
const uri = 'mongodb://professor:professor@3.84.147.223:27017/universidade?authSource=admin';

mongoose.connect(uri)
  .then(() => {
    console.log('Conectado ao banco de dados NoSQL (MongoDB) com sucesso\n');
  }).catch((erro) => {
    console.log('Erro na conexão ao banco de dados NoSQL:', erro.message);
  });

module.exports = mongoose;
