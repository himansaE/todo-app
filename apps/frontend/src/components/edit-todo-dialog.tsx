import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTodo } from "@/api/requests";
import type { Todo } from "@repo/types";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

interface EditTodoDialogProps {
    todo: Todo;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function EditTodoDialog({ todo, open, onOpenChange }: EditTodoDialogProps) {
    const [title, setTitle] = useState(todo.title);
    const [description, setDescription] = useState(todo.description || "");

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: (updates: { title: string; description?: string }) =>
            updateTodo(todo.id, updates),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] });
            onOpenChange(false);
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        mutation.mutate({
            title: title.trim(),
            description: description.trim() || undefined,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Edit Todo</DialogTitle>
                        <DialogDescription>
                            Make changes to your todo. Click save when you're done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <label htmlFor="edit-title" className="text-sm font-medium">
                                Title <span className="text-red-500">*</span>
                            </label>
                            <Input
                                id="edit-title"
                                placeholder="Enter todo title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                maxLength={100}
                                required
                                autoFocus
                            />
                            <span className="text-xs text-neutral-500 text-right">
                                {title.length}/100
                            </span>
                        </div>
                        <div className="grid gap-2">
                            <label htmlFor="edit-description" className="text-sm font-medium">
                                Description
                            </label>
                            <Textarea
                                id="edit-description"
                                placeholder="Add details (optional)"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                maxLength={500}
                                rows={4}
                                className="resize-none max-h-32"
                            />
                            <span className="text-xs text-neutral-500 text-right">
                                {description.length}/500
                            </span>
                        </div>
                        {mutation.isError && (
                            <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                                Failed to update todo. Please try again.
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={mutation.isPending}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={!title.trim() || mutation.isPending}>
                            {mutation.isPending && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
