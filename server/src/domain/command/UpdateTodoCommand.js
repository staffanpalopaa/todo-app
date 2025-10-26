import Todo from '../entity/Todo.js';
import db from '../../infrastructure/db/index.js';

class UpdateTodoCommand {
  static async execute({ id, title, description, dueDate, priority, isCompleted }) {
    const existingTodo = await db.findById('Todo', id);

    if (!existingTodo) {
      throw new Error('Todo not found.');
    }

    const updatedTodoData = {
      title,
      description,
      dueDate,
      priority,
      isCompleted,
    };

    const updated = await db.update('Todo', id, updatedTodoData);

    return updated;
  }
}

export default UpdateTodoCommand;