const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
const PORT = 3000;

app.use(express.json());

let alunos = [
  {
    id: 1,
    nome: "João Silva",
    curso: "Sistemas de Informação"
  },
  {
    id: 2,
    nome: "Maria Souza",
    curso: "Análise e Desenvolvimento de Sistemas"
  }
];

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Alunos",
      version: "1.0.0",
      description: "API CRUD de alunos utilizando Express e Swagger"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ]
  },
  apis: ["./index.js"]
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocs)
);


app.get("/alunos", (req, res) => {
  res.status(200).json(alunos);
});

app.get("/alunos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const aluno = alunos.find(a => a.id === id);

  if (!aluno) {
    return res.status(404).json({
      mensagem: "Aluno não encontrado"
    });
  }

  res.status(200).json(aluno);
});


app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;

  const novoAluno = {
    id: alunos.length > 0
      ? alunos[alunos.length - 1].id + 1
      : 1,
    nome,
    curso
  };

  alunos.push(novoAluno);

  res.status(201).json(novoAluno);
});


app.put("/alunos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const aluno = alunos.find(a => a.id === id);

  if (!aluno) {
    return res.status(404).json({
      mensagem: "Aluno não encontrado"
    });
  }

  aluno.nome = req.body.nome || aluno.nome;
  aluno.curso = req.body.curso || aluno.curso;

  res.status(200).json(aluno);
});


app.delete("/alunos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const indice = alunos.findIndex(a => a.id === id);

  if (indice === -1) {
    return res.status(404).json({
      mensagem: "Aluno não encontrado"
    });
  }

  alunos.splice(indice, 1);

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});