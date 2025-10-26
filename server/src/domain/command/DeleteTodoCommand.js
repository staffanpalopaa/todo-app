import db from '../../infrastructure/db/index.js';

class DeleteTodoCommand {
  static async execute({ id }) {
    const todoToDelete = await db.findById('Todo', id);

    if (!todoToDelete) {
      throw new Error('Todo not found.');
    }

    const removed = await db.remove('Todo', id);

    if (!removed) {
      throw new Error('Failed to delete todo.');
    }

    return todoToDelete;
  }
}

export default DeleteTodoCommand;