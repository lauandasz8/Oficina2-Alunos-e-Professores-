const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAll = async (req, res) => {
  try {
    const professores = await prisma.teacher.findMany();
    res.json(professores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  const { nome, email, idade } = req.body;
  try {
    const professor = await prisma.teacher.create({ data: { nome, email, idade } });
    res.json(professor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const update = async (req, res) => {
  const { id } = req.params;
  const { nome, email } = req.body;
  try {
    const professor = await prisma.teacher.update({
      where: { id: parseInt(id) },
      data: { nome, email }
    });
    res.json(professor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.teacher.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Professor deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, create, update, remove };
