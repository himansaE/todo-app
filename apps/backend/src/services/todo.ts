import { Todo } from "@utils/schema";

// Payload types for creating/updating from the API
type CreateTodoInput = {
    title: string;
    description?: string;
    color?: string;
    completed?: boolean;
};

type UpdateTodoInput = Partial<CreateTodoInput>;

const getTodos = async () => {
    const todos = await Todo.find().sort({ createdAt: -1 });
    return todos;
};

const searchTodos = async (query: string) => {
    if (!query.trim()) {
        return getTodos();
    }

    const todos = await Todo.find({
        $or: [
            { title: { $regex: query, $options: "i" } },
            { description: { $regex: query, $options: "i" } },
        ],
    }).sort({ createdAt: -1 });
    return todos;
};

const createTodo = async (data: CreateTodoInput) => {
    const created = await Todo.create(data);
    return created;
};

const updateTodo = async (id: string, data: UpdateTodoInput) => {
    const updated = await Todo.findByIdAndUpdate(id, data, { new: true });
    return updated;
};

const deleteTodo = async (id: string) => {
    const deleted = await Todo.findByIdAndDelete(id);
    return !!deleted;
};

export { getTodos, searchTodos, createTodo, updateTodo, deleteTodo };