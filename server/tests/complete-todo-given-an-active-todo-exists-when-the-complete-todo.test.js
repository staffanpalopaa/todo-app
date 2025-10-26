import path from 'path';
import { fileURLToPath } from 'url';
import { loadFeature, defineFeature } from 'jest-cucumber';
import request from 'supertest';
import app from '../src/bootstrap/app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const feature = loadFeature(path.resolve(__dirname, 'complete-todo-given-an-active-todo-exists-when-the-complete-todo.feature'));

const TODO_DESCRIPTION = 'Test todo description';
const TODO_TITLE = 'My active todo to complete';
const CURRENT_DATE = '2025-10-26T16:57:31.697Z';

let apiResponse;
let todoId;
let createdTodoTitle;
let createdTodoDescription;
let createdTodoDueDate;
let createdTodoPriority;

defineFeature(feature, test => {
  test(
    'Given an active todo exists; When the Complete Todo command is invoked for that todo; Then a Todo Completed event is published, and the todo is marked as completed.',
    ({ given, when, then }) => {
      given('an active todo exists', async () => {
        const createResponse = await request(app)
          .post('/api/v1/create-todo')
          .send({
            "title": TODO_TITLE,
            "description": TODO_DESCRIPTION,
            "dueDate": "2025-12-31",
            "priority": "Low"
          });
        expect(createResponse.statusCode).toBe(200);
        expect(createResponse.body).toHaveProperty('id');
        expect(createResponse.body).toHaveProperty('title', TODO_TITLE);
        expect(createResponse.body).toHaveProperty('description', TODO_DESCRIPTION);
        expect(createResponse.body).toHaveProperty('dueDate', '2025-12-31');
        expect(createResponse.body).toHaveProperty('priority', 'Low');
        expect(createResponse.body).toHaveProperty('isCompleted', 'false');
        todoId = createResponse.body.id;
        createdTodoTitle = createResponse.body.title;
        createdTodoDescription = createResponse.body.description;
        createdTodoDueDate = createResponse.body.dueDate;
        createdTodoPriority = createResponse.body.priority;
      });

      when('the Complete Todo command is invoked for that todo', async () => {
        apiResponse = await request(app)
          .post('/api/v1/complete-todo')
          .send({
            "id": todoId,
            "title": createdTodoTitle
          });
      });

      then('a Todo Completed event is published, and the todo is marked as completed.', async () => {
        expect(apiResponse.statusCode).toBe(200);
        expect(apiResponse.body).toHaveProperty('id', todoId);
        expect(apiResponse.body).toHaveProperty('title', createdTodoTitle);
        expect(apiResponse.body).toHaveProperty('description', createdTodoDescription);
        expect(apiResponse.body).toHaveProperty('dueDate', createdTodoDueDate);
        expect(apiResponse.body).toHaveProperty('priority', createdTodoPriority);
        expect(apiResponse.body).toHaveProperty('isCompleted', 'true');
      });
    }
  );
});