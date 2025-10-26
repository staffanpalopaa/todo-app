import { v4 as uuidv4 } from 'uuid';

class Todo {
  constructor({
    id = uuidv4(),
    title,
    description,
    dueDate,
    priority,
    isCompleted = 'false',
  }) {
    if (!title) {
      throw new Error('Title is required.');
    }

    if (typeof isCompleted !== 'string') {
      throw new Error('isCompleted must be a string (e.g., "true" or "false").');
    }

    this.id = id;
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.isCompleted = isCompleted;
  }

  update({ title, description, dueDate, priority, isCompleted }) {
    if (title !== undefined) {
      this.title = title;
    }
    if (description !== undefined) {
      this.description = description;
    }
    if (dueDate !== undefined) {
      this.dueDate = dueDate;
    }
    if (priority !== undefined) {
      this.priority = priority;
    }
    if (isCompleted !== undefined) {
      if (typeof isCompleted !== 'string') {
        throw new Error('isCompleted must be a string (e.g., "true" or "false").');
      }
      this.isCompleted = isCompleted;
    }
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      dueDate: this.dueDate,
      priority: this.priority,
      isCompleted: this.isCompleted,
    };
  }
}

export default Todo;