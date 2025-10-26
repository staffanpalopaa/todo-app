import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useDeleteTodo } from "@/api/todos";

interface DeleteTodoAlertDialogProps {
  todoId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const DeleteTodoAlertDialog = ({
  todoId,
  isOpen,
  onClose,
}: DeleteTodoAlertDialogProps) => {
  const deleteTodoMutation = useDeleteTodo();

  const handleDelete = () => {
    if (todoId) {
      deleteTodoMutation.mutate({ id: todoId }, {
        onSuccess: () => {
          onClose();
        },
      });
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your todo
            and remove its data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteTodoMutation.isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleteTodoMutation.isPending}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            {deleteTodoMutation.isPending ? "Deleting..." : "Continue"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteTodoAlertDialog;