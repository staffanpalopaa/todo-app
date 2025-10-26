import path from 'path';
import { fileURLToPath } from 'url';
import { loadFeature, defineFeature } from 'jest-cucumber';
import request from 'supertest';
import app from '../src/bootstrap/app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TODO_DESCRIPTION = 'Test todo description';
const CURRENT_DATE = '2025-10-26T16:57:31.695Z';

let apiResponse;
let todoId;
const originalTodoTitle = 'Original Todo Title';
const updatedTodoTitle = 'Updated Todo Title';
const updatedDueDate = '2025-11-01';
const updatedPriority = 'High';
const updatedIsCompleted = 'false';

const feature = loadFeature(path.resolve(__dirname, './update-todo-given-an-existing-todo-with-specific-details-when-the-update.feature'));

defineFeature(feature, test => {
  test(
    'Given an existing todo with specific details; When the Update Todo command is invoked with new details for that todo; Then a Todo Updated event is published, and the todo\'s details are changed.',
    ({ given, when, then }) => {
      given('an existing todo with specific details', async () => {
        const createResponse = await request(app)
          .post('/api/v1/create-todo')
          .send({ "title": originalTodoTitle, "description": "Original description", "dueDate": "2025-10-30", "priority": "Medium" });

        expect(createResponse.status).toBe(200);
        expect(createResponse.body).toHaveProperty('id');
        todoId = createResponse.body.id;
      });

      when('the Update Todo command is invoked with new details for that todo', async () => {
        apiResponse = await request(app)
          .post('/api/v1/update-todo')
          .send({
            "id": todoId,
            "title": updatedTodoTitle,
            "description": TODO_DESCRIPTION,
            "dueDate": updatedDueDate,
            "priority": updatedPriority,
            "isCompleted": updatedIsCompleted
          });
      });

      then('a Todo Updated event is published, and the todo\'s details are changed.', async () => {
        expect(apiResponse.status).toBe(200);
        expect(apiResponse.body).toHaveProperty('id', todoId);
        expect(apiResponse.body).toHaveProperty('title', updatedTodoTitle);
        expect(apiResponse.body).toHaveProperty('description', TODO_DESCRIPTION);
        expect(apiResponse.body).toHaveProperty('dueDate', updatedDueDate);
        expect(apiResponse.body).toHaveProperty('priority', updatedPriority);
        expect(apiResponse.body).toHaveProperty('isCompleted', updatedIsCompleted);
      });
    }
  );
});