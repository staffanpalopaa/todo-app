import { v4 as uuidv4 } from 'uuid';
import Todo from '../../domain/entity/Todo.js';
import db from '../../infrastructure/db/index.js';

class CreateTodoCommand {
  static async execute({ title, description, dueDate, priority }) {
    const todoData = {
      id: uuidv4(),
      title,
      description: description ?? null,
      dueDate: dueDate ?? null,
      priority: priority ?? null,
      isCompleted: 'false',
    };
    const todo = new Todo(todoData);
    await db.insert('Todo', todo.toJSON());
    return todo.toJSON();
  }
}

export default CreateTodoCommand;