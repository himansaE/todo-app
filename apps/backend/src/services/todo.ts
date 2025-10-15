import { Todo } from "../utils/schema";

const getTodos = async () => {
    const todos = await Todo.find().sort({ createdAt: -1 });
    return todos;
 
};

const createTodo = async (data: Todo) => {
    const todo = new Todo(data);
    await todo.save();
    return todo;
};

const updateTodo = async ( data: Partial<Omit<Todo, "createdAt" >>) => {
    const todo = await Todo.findByIdAndUpdate(data.id, data, { new: true });
    return todo;
}

const deleteTodo = async (id: string) => {
    await Todo.findByIdAndDelete(id);
};

export default { getTodos, createTodo, updateTodo, deleteTodo };