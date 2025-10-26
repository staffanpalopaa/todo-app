import { useState } from "react";
import DataTable from "@/components/shared/DataTable";
import { getTodoColumns, TodoColumnActions } from "./TodoColumns";
import { useGetAllTodos, useDeleteTodo, useCompleteTodo } from "@/api/todos";
import { Todo, CompleteTodoRequest } from "@/lib/validators";
import CreateTodoDialog from "./CreateTodoDialog";
import EditTodoDialog from "./EditTodoDialog";
import DeleteTodoAlertDialog from "./DeleteTodoAlertDialog";
import PageHeader from "@/components/shared/PageHeader";

const TodoTableWrapper = () => {
  const { data: todos, isLoading, isError } = useGetAllTodos();
  const completeTodoMutation = useCompleteTodo();

  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [deletingTodoId, setDeletingTodoId] = useState<string | null>(null);

  const todoActions: TodoColumnActions = {
    onEdit: (todo) => {
      setEditingTodo(todo);
    },
    onDelete: (todoId) => {
      setDeletingTodoId(todoId);
    },
    onComplete: (todoToComplete: CompleteTodoRequest) => {
      completeTodoMutation.mutate(todoToComplete);
    },
  };

  const columns = getTodoColumns(todoActions);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Todo List"
        description="Manage your tasks and keep track of your progress."
        actions={<CreateTodoDialog />}
      />
      <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10">
        <DataTable
          columns={columns}
          data={todos || []}
          isLoading={isLoading}
          isError={isError}
        />
      </div>

      <EditTodoDialog
        todo={editingTodo}
        isOpen={!!editingTodo}
        onClose={() => setEditingTodo(null)}
      />

      <DeleteTodoAlertDialog
        todoId={deletingTodoId}
        isOpen={!!deletingTodoId}
        onClose={() => setDeletingTodoId(null)}
      />
    </div>
  );
};

export default TodoTableWrapper;