import db from '../../infrastructure/db/index.js';

class CompleteTodoCommand {
  static async execute({ id }) {
    const associatedEntityName = 'Todo';

    const existingTodo = await db.findById(associatedEntityName, id);

    if (!existingTodo) {
      const error = new Error('Todo not found.');
      error.statusCode = 404;
      throw error;
    }

    const updatedTodo = await db.update(associatedEntityName, id, { isCompleted: 'true' });

    return updatedTodo;
  }
}

export default CompleteTodoCommand;