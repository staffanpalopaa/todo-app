import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import UpdateTodoForm from "./UpdateTodoForm";
import { useUpdateTodo } from "@/api/todos";
import { Todo, UpdateTodoRequest } from "@/lib/validators";

interface EditTodoDialogProps {
  todo: Todo | null;
  isOpen: boolean;
  onClose: () => void;
}

const EditTodoDialog = ({ todo, isOpen, onClose }: EditTodoDialogProps) => {
  const updateTodoMutation = useUpdateTodo();

  const handleSubmit = (data: UpdateTodoRequest) => {
    updateTodoMutation.mutate(data, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
        </DialogHeader>
        {todo ? (
          <UpdateTodoForm
            todo={todo}
            onSubmit={handleSubmit}
            isLoading={updateTodoMutation.isPending}
          />
        ) : (
          <div className="text-center py-4 text-muted-foreground">
            No todo selected for editing.
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EditTodoDialog;