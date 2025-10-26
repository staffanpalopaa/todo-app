import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import CreateTodoForm from "./CreateTodoForm";
import { useCreateTodo } from "@/api/todos";
import { CreateTodoRequest } from "@/lib/validators";

const CreateTodoDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const createTodoMutation = useCreateTodo();

  const handleSubmit = (data: CreateTodoRequest) => {
    createTodoMutation.mutate(data, {
      onSuccess: () => {
        setIsOpen(false);
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Create Todo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Todo</DialogTitle>
        </DialogHeader>
        <CreateTodoForm
          onSubmit={handleSubmit}
          isLoading={createTodoMutation.isPending}
        />
      </DialogContent>
    </Dialog>
  );
};

export default CreateTodoDialog;