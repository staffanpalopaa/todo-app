import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import {
  Todo,
  CreateTodoRequest,
  UpdateTodoRequest,
  CompleteTodoRequest,
  DeleteTodoRequest,
} from "@/lib/validators";
import { api } from "@/lib/api";

const QUERY_KEY_TODOS = ["todos"];

export const useGetAllTodos = () => {
  return useQuery<Todo[]>({
    queryKey: QUERY_KEY_TODOS,
    queryFn: () => api.get("/get-all-todos"),
  });
};

export const useCreateTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newTodo: CreateTodoRequest) =>
      api.post<Todo>("/create-todo", newTodo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY_TODOS });
      toast({
        title: "Todo Created",
        description: "Your todo has been successfully created.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error creating todo",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    },
  });
};

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updatedTodo: UpdateTodoRequest) =>
      api.post<Todo>("/update-todo", {
        ...updatedTodo,
        isCompleted: updatedTodo.isCompleted ? 'true' : 'false' // Convert boolean to string for API
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY_TODOS });
      toast({
        title: "Todo Updated",
        description: "Your todo has been successfully updated.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error updating todo",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    },
  });
};

export const useCompleteTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (todoToComplete: CompleteTodoRequest) =>
      api.post<Todo>("/complete-todo", todoToComplete),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY_TODOS });
      toast({
        title: "Todo Completed",
        description: "The todo has been marked as completed.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error completing todo",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (todoToDelete: DeleteTodoRequest) =>
      api.post<Todo>("/delete-todo", todoToDelete),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY_TODOS });
      toast({
        title: "Todo Deleted",
        description: "The todo has been successfully deleted.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error deleting todo",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    },
  });
};