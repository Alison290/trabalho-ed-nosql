const mongoose = require('mongoose');

// Substitua esta URI pela string de conexão do seu MongoDB (Local ou Atlas)
const uri = 'mongodb://professor:professor@3.84.147.223:27017/universidade?authSource=admin';

mongoose.connect(uri)
  .then(() => {
    console.log('Conectado ao banco de dados NoSQL (MongoDB) com sucesso\n');
  }).catch((erro) => {
    console.log('Erro na conexão ao banco de dados NoSQL:', erro.message);
  });

module.exports = mongoose;