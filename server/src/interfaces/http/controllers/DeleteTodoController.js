import express from 'express';
import DeleteTodoCommand from '../../../domain/command/DeleteTodoCommand.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ message: 'id is required.' });
  }

  try {
    const deletedTodo = await DeleteTodoCommand.execute({ id });
    res.status(200).json(deletedTodo);
  } catch (error) {
    if (error.message === 'Todo not found.') {
      return res.status(404).json({ message: error.message });
    }
    res.status(400).json({ message: error.message });
  }
});

export default {
  routeBase: '/delete-todo',
  router,
};