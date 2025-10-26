import path from 'path';
import { fileURLToPath } from 'url';
import { loadFeature, defineFeature } from 'jest-cucumber';
import request from 'supertest';
import app from '../src/bootstrap/app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const feature = loadFeature(path.resolve(__dirname, 'delete-todo-given-an-existing-todo-when-the-delete-todo-command-is-invoked.feature'));

const TODO_DESCRIPTION = 'Test todo description';
const CURRENT_DATE = '2025-10-26T16:57:31.698Z';
let apiResponse;
let createdTodoId;
let createdTodoTitle;

defineFeature(feature, test => {
  test(
    'Given an existing todo; When the Delete Todo command is invoked for that todo; Then a Todo Deleted event is published, and the todo is removed.',
    ({ given, when, then }) => {
      given('an existing todo', async () => {
        const createResponse = await request(app)
          .post('/api/v1/create-todo')
          .send({ "title": 'Todo to be deleted', "description": TODO_DESCRIPTION });

        expect(createResponse.statusCode).toBe(200);
        expect(createResponse.body).toHaveProperty('id');
        expect(createResponse.body).toHaveProperty('title', 'Todo to be deleted');
        expect(createResponse.body).toHaveProperty('isCompleted');

        createdTodoId = createResponse.body.id;
        createdTodoTitle = createResponse.body.title;
      });

      when('the Delete Todo command is invoked for that todo', async () => {
        apiResponse = await request(app)
          .post('/api/v1/delete-todo')
          .send({ "id": createdTodoId });
      });

      then('a Todo Deleted event is published, and the todo is removed.', async () => {
        expect(apiResponse.statusCode).toBe(200);
        expect(apiResponse.body).toHaveProperty('id', createdTodoId);
        expect(apiResponse.body).toHaveProperty('title', createdTodoTitle);
        expect(apiResponse.body).toHaveProperty('isCompleted');

        const getAllResponse = await request(app)
          .get('/api/v1/get-all-todos');

        expect(getAllResponse.statusCode).toBe(200);
        const todos = getAllResponse.body;
        const todoStillExists = todos.some(todo => todo.id === createdTodoId);
        expect(todoStillExists).toBe(false);
      });
    }
  );
});