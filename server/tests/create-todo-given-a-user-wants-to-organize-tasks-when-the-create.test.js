import path from 'path';
import { fileURLToPath } from 'url';
import { loadFeature, defineFeature } from 'jest-cucumber';
import request from 'supertest';
import app from '../src/bootstrap/app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TODO_DESCRIPTION = 'Test todo description';
const CURRENT_DATE = '2025-10-26T16:57:31.694Z';
let apiResponse;

const feature = loadFeature(path.resolve(__dirname, 'create-todo-given-a-user-wants-to-organize-tasks-when-the-create.feature'));

defineFeature(feature, test => {
  test(
    'Given a user wants to organize tasks; When the Create Todo command is invoked with task details; Then a Todo Created event is published, and the new todo is added to the list.',
    ({ given, when, then }) => {
      given('a user wants to organize tasks', async () => {});

      when('the Create Todo command is invoked with task details', async () => {
        apiResponse = await request(app)
          .post('/api/v1/create-todo')
          .send({ "title": TODO_DESCRIPTION });
      });

      then('a Todo Created event is published, and the new todo is added to the list.', async () => {
        expect(apiResponse.statusCode).toBe(200);
        expect(apiResponse.body).toHaveProperty('id');
        expect(typeof apiResponse.body.id).toBe('string');
        expect(apiResponse.body.title).toBe(TODO_DESCRIPTION);
        expect(apiResponse.body.isCompleted).toBe('false');
      });
    }
  );
});