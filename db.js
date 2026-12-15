// db.js
const { Pool } = require('pg');

// Configuração da conexão com o PostgreSQL
const pool = new Pool({
  host: 'localhost',
  user: 'postgres',          // seu usuário do PostgreSQL
  password: 'postgrefatec',  // sua senha
  database: 'parque',        // nome do banco de dados
  port: 5432                 // porta padrão do PostgreSQL
});

// Teste opcional de conexão
pool.connect()
  .then(() => console.log('✅ Conectado ao banco PostgreSQL'))
  .catch(err => console.error('❌ Erro ao conectar ao banco:', err));

module.exports = pool;
