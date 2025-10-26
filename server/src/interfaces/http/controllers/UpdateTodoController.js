import express from 'express';
import UpdateTodoCommand from '../../../domain/command/UpdateTodoCommand.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { id, title, description, dueDate, priority, isCompleted } = req.body;

  if (!id) return res.status(400).json({ message: 'id is required.' });
  if (!title) return res.status(400).json({ message: 'title is required.' });
  if (!isCompleted) return res.status(400).json({ message: 'isCompleted is required.' });

  try {
    const result = await UpdateTodoCommand.execute({ id, title, description, dueDate, priority, isCompleted });
    res.status(200).json(result);
  } catch (err) {
    if (err.message === 'Todo not found.') {
      return res.status(400).json({ message: err.message });
    }
    res.status(400).json({ message: err.message });
  }
});

export default {
  routeBase: '/update-todo',
  router,
};