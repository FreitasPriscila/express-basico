const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Motor de views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//Servir arquivos estáticos da pasta "public" (css, imagens)
app.use(express.static(path.join(__dirname, 'public')));

//permitir ler json no body (útil mais á frente)
app.use(express.json());

//middleware de log (vamos testar isso mais tarde)
 app.use((req, res, next) => {
    const now = new Date();
    console.log(`[${now.toLocaleString()}] ${req.method} ${req.originalUrl}`);
    next();
 });

 //aqui vamos adicionar rotas nos próximos passos

// Rota inicial
app.get('/', (req, res) => {
  res.send('Página inicial');
});

// Rota que retorna JSON
app.get('/contato', (req, res) => {
  res.json({ nome: 'Priscila', email: 'pri@email.com' });
});

app.get('/produtos', (req, res) => {
  const produtos = ['Notebook', 'Mouse', 'Teclado'];
  let html = '<h1>Produtos</h1><ul>';
  produtos.forEach(p => html += `<li>${p}</li>`);
  html += '</ul>';
  res.send(html);
});

app.get('/api/produtos', (req, res) => {
  res.json([
    { id: 1, nome: 'Notebook', preco: 2500 },
    { id: 2, nome: 'Mouse', preco: 80 }
  ]);
});


app.get('/maiusculo/:texto', (req, res) => {
  const texto = req.params.texto;
  res.send(texto.toUpperCase());
});


app.get('/aluno/:nome/:idade', (req, res) => {
  const { nome, idade } = req.params;
  if (!nome || !idade) return res.status(400).send('Nome e idade são obrigatórios.');
  if (isNaN(Number(idade))) return res.status(400).send('Idade deve ser número.');
  res.send(`O aluno ${nome} tem ${idade} anos.`);
});


app.get('/busca', (req, res) => {
  const q = req.query.q;
  if (!q) return res.status(400).send('Informe termos usando ?q=valor');
  res.send(`Você buscou por: ${q}`);
});


app.get('/soma/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  if (Number.isNaN(a) || Number.isNaN(b)) return res.status(400).send('Parâmetros devem ser números.');
  res.send(`Resultado: ${a + b}`);
});


const usuarios = require('./routes/usuarios');
app.use('/usuarios', usuarios);


app.get('/produtos-ejs', (req, res) => {
  const produtos = [
    { nome: 'Notebook', preco: 2500 },
    { nome: 'Mouse', preco: 80 },
    { nome: 'Teclado', preco: 150 }
  ];
  res.render('produtos', {
    titulo: 'Lista de Produtos',
    mensagem: 'Produtos disponíveis:',
    produtos
  });
});

app.listen(port, ()=> {
    console.log(`Servidor rodando : http://localhost:${port}`);
});
