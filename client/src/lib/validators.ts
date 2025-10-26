import { z } from "zod";

// Base Todo Schema for response data
export const todoSchema = z.object({
  id: z.string().min(1, "ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  priority: z.string().optional(),
  isCompleted: z.string().transform((val) => val === 'true'), // Transform 'true'/'false' strings to boolean
});

// Request schema for creating a Todo
// Omit 'id' and 'isCompleted' as they are server-generated or default (false) on creation
export const createTodoRequestSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  priority: z.string().optional(),
});

// Request schema for updating a Todo
// 'id' and 'isCompleted' can be updated, and are required by the spec for update.
export const updateTodoRequestSchema = z.object({
  id: z.string().min(1, "ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  priority: z.string().optional(),
  isCompleted: z.boolean(), // Transform boolean to string 'true'/'false' for API
});

// Request schema for completing a Todo
// As per spec, it requires 'id' and 'title', and other optional fields.
export const completeTodoRequestSchema = z.object({
  id: z.string().min(1, "ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  priority: z.string().optional(),
});

// Request schema for deleting a Todo
export const deleteTodoRequestSchema = z.object({
  id: z.string().min(1, "ID is required"),
});

// TypeScript types
export type Todo = z.infer<typeof todoSchema>;
export type CreateTodoRequest = z.infer<typeof createTodoRequestSchema>;
export type UpdateTodoRequest = z.infer<typeof updateTodoRequestSchema>;
export type CompleteTodoRequest = z.infer<typeof completeTodoRequestSchema>;
export type DeleteTodoRequest = z.infer<typeof deleteTodoRequestSchema>;