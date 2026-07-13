"use client";

import { useState } from "react";
import TodoList from "@/components/TodoList";
import TodoForm from "@/components/TodoForm";
import { useTheme } from "next-themes";
import { Check, MoonIcon, PlusIcon, SunIcon, Trash } from "lucide-react";

const todosData = [
  { id: "1", text: "Learn Next.js 15", completed: false },
  { id: "2", text: "Master Node.js", completed: true },
  { id: "3", text: "Learn MongoDB", completed: true },
  { id: "4", text: "Learn Supabase", completed: false },
  { id: "5", text: "Learn react", completed: true },
  { id: "6", text: "Learn javascript", completed: true },
  { id: "7", text: "Learn tailwind", completed: false },
  { id: "8", text: "Learn sanity", completed: true },
];

export default function Home() {
  const [todos, setTodos] = useState(todosData);
  const [input, setInput] = useState("");
  const { theme = "dark", setTheme } = useTheme();
  const [filter, setFilter] = useState("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const pendingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - pendingCount;

  if (todos.length === 0) {
    return (
      <div className="text-center p-8">
        <p className="text-muted-foreground">No todos yet. Add one above!</p>
      </div>
    );
  }

  // Add new todo
  const addTodo = (text: string) => {
    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  // Delete todo
  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle todo completion
  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // Update todo text
  const updateTodo = (id: string, newText: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo)),
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(input.trim());
    setInput("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4 sm:px-6 bg-background">
      <div className="w-full max-w-lg">
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-foreground">Todo App</h1>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full hover:bg-muted transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <SunIcon className="h-5 w-5" />
            ) : (
              <MoonIcon className="h-5 w-5" />
            )}
          </button>
        </header>

        {/* <TodoForm addTodo={addTodo} /> */}

        <div>
          <form onSubmit={handleSubmit}>
            <div className="border border-foreground rounded-2xl flex justify-between items-center px-4 py-2 bg-[#faf7f7]">
              <input
                type="text"
                value={input}
                placeholder="Add new todo"
                className="focus:outline-none "
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-1 bg-background rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
              >
                <PlusIcon className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
        {/* 
        <main className="mt-6">
          <TodoList
            todos={todos}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
            updateTodo={updateTodo}
          />
        </main> */}

        <div className="my-4 flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            <span>{pendingCount} pending</span>
            {completedCount > 0 && <span>, {completedCount} completed</span>}
          </div>

          <div className="flex space-x-2 text-sm">
            <button
              onClick={() => setFilter("all")}
              className={`px-2 py-1 rounded-md transition-colors ${filter === "all"
                  ? "bg-[#ebe2e2] text-foreground"
                  : "hover:bg-muted"
                }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`px-2 py-1 rounded-md transition-colors ${filter === "active"
                  ? "bg-[#ebe2e2] text-foreground"
                  : "hover:bg-muted"
                }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-2 py-1 rounded-md transition-colors ${filter === "completed"
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
                }`}
            >
              Completed
            </button>
          </div>
        </div>

        <ul className="w-full">
          {filteredTodos.map((todo, id) => (
            <li key={id} className="mt-4 ">
              <div className="flex justify-between items-center gap-6 border border-foreground rounded-xl">
                <div className="flex gap-4 px-4">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`flex justify-center items-center flex-shrink-0 w-5 h-5 rounded-md border transition-colors ${todo.completed
                        ? "bg-muted border-foreground"
                        : "border-muted hover:border-foreground"
                      }`}
                    aria-label={
                      todo.completed ? "Mark as incomplete" : "Mark as complete"
                    }
                  >
                    {todo.completed && (
                      <Check className="w-4 h-4 text-foreground" />
                    )}
                  </button>
                  <p>{todo.text}</p>
                </div>

                <button className="p-2" onClick={() => deleteTodo(todo.id)}>
                  <Trash className="w-5 h-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
