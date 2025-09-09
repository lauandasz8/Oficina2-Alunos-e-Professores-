const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAll = async (req, res) => {
  const alunos = await prisma.aluno.findMany();
  res.json(alunos);
};

exports.create = async (req, res) => {
  const { nome, email, idade } = req.body;
  const novoAluno = await prisma.aluno.create({ data: { nome, email, idade } });
  res.json(novoAluno);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { nome, email } = req.body;
  const atualizado = await prisma.aluno.update({
    where: { id: parseInt(id) },
    data: { nome, email }
  });
  res.json(atualizado);
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  await prisma.aluno.delete({ where: { id: parseInt(id) } });
  res.json({ message: 'Aluno deletado' });
};
