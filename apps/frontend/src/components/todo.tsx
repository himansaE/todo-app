import { useState } from "react";
import { cn } from "@lib/utils";
import { Todo } from "@repo/types";
import { TrashIcon } from "@/components/icons";
import { Pencil, Loader2 } from "lucide-react";
import { EditTodoDialog } from "./edit-todo-dialog";
import { updateTodo, deleteTodo } from "@/api/requests";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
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

type UITodo = Todo & { createdAt?: string; updatedAt?: string };

type TodoProps = {
    todo: UITodo;
};

export const TodoRender = ({ todo }: TodoProps) => {
    const [showEditDialog, setShowEditDialog] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const queryClient = useQueryClient();

    const toggleMutation = useMutation({
        mutationFn: (completed: boolean) => updateTodo(todo.id, { completed }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] });
        },
        onError: () => {
            toast.error('Failed to update todo');
        },
    });

    const deleteMutation = useMutation({
        mutationFn: () => deleteTodo(todo.id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] });
            setShowDeleteDialog(false);
            toast.success('Todo deleted successfully');
        },
        onError: () => {
            toast.error('Failed to delete todo');
        },
    });

    const handleToggle = () => {
        toggleMutation.mutate(!todo.completed);
    };

    const handleDelete = () => {
        deleteMutation.mutate();
    };

    const isUpdating = toggleMutation.isPending || deleteMutation.isPending;

    return (
        <>
            <article
                className={cn("break-inside-avoid rounded-xl p-4 shadow-sm ring-1 ring-black/5 bg-white dark:bg-neutral-900  w-full")}
                aria-checked={Boolean(todo.completed)}
                data-id={todo.id}
            >
                <header className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-3 flex-1 justify-center">
                        <Checkbox
                            checked={todo.completed}
                            onCheckedChange={handleToggle}
                            disabled={toggleMutation.isPending}
                            aria-label="Mark as complete"
                        />
                        <h3
                            className={cn(
                                "text-base font-semibold leading-6 text-xl font-bold text-neutral-900 dark:text-neutral-50 flex-1",
                                { "line-through text-neutral-600": todo.completed }
                            )}
                        >
                            {todo.title}
                        </h3>
                    </div>
                    <div className="flex gap-1">
                        <button
                            type="button"
                            onClick={() => setShowEditDialog(true)}
                            disabled={isUpdating}
                            className={cn(
                                "inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-neutral-600 hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20",
                                "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                            )}
                            aria-label="Edit todo"
                            title="Edit"
                        >
                            <Pencil className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowDeleteDialog(true)}
                            disabled={isUpdating}
                            className={cn(
                                "inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-200",
                                "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                            )}
                            aria-label="Delete todo"
                            title="Delete"
                        >
                            <TrashIcon className="h-4 w-4" />
                        </button>
                    </div>
                </header>

                {todo.description ? (
                    <p className={cn("whitespace-pre-wrap text-sm font-medium text-neutral-700 dark:text-neutral-300")}>{todo.description}</p>
                ) : null}
            </article>

            <EditTodoDialog
                todo={todo}
                open={showEditDialog}
                onOpenChange={setShowEditDialog}
            />

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Todo</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete "{todo.title}"? This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleteMutation.isPending}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            disabled={deleteMutation.isPending}
                            className="bg-red-600 hover:bg-red-700 focus:ring-red-600 disabled:opacity-50"
                        >
                            {deleteMutation.isPending && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
};