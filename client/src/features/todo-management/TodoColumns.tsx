import { ColumnDef } from "@/components/shared/DataTable";
import { Todo } from "@/lib/validators";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { CompleteTodoRequest } from "@/lib/validators";

// Define a type for the actions that can be passed to the columns
export interface TodoColumnActions {
  onEdit: (todo: Todo) => void;
  onDelete: (todoId: string) => void;
  onComplete: (todo: CompleteTodoRequest) => void;
}

export const getTodoColumns = (actions: TodoColumnActions): ColumnDef<Todo>[] => [
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => <div className="font-medium">{row.title}</div>,
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <div className="text-sm text-muted-foreground line-clamp-1 max-w-xs">
        {row.description || "-"}
      </div>
    ),
  },
  {
    accessorKey: "dueDate",
    header: "Due Date",
    cell: ({ row }) => (
      <div className="text-sm">
        {row.dueDate ? new Date(row.dueDate).toLocaleDateString() : "-"}
      </div>
    ),
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => (
      <Badge
        variant={
          row.priority === "High"
            ? "destructive"
            : row.priority === "Medium"
            ? "default"
            : "secondary"
        }
      >
        {row.priority || "Low"}
      </Badge>
    ),
  },
  {
    accessorKey: "isCompleted",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.isCompleted ? "success" : "outline"}>
        {row.isCompleted ? "Completed" : "Pending"}
      </Badge>
    ),
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const todo = row;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => actions.onEdit(todo)}>Edit</DropdownMenuItem>
            {!todo.isCompleted && (
              <DropdownMenuItem
                onClick={() =>
                  actions.onComplete({
                    id: todo.id,
                    title: todo.title,
                    description: todo.description,
                    dueDate: todo.dueDate,
                    priority: todo.priority,
                  })
                }
              >
                Mark as Complete
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={() => actions.onDelete(todo.id)} className="text-red-600">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];