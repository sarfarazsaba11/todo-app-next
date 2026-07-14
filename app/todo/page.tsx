"use client"

import { Check, Moon, Plus, Sun, Trash } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useState } from 'react'

const Home = () => {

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

    // add new todo 

    const [todos, setTodos] = useState(todosData)
    const { theme = "dark", setTheme } = useTheme();
    const [input, setInput] = useState("")
    const [filter, setFilter] = useState("all")

    const pending = todos.filter((todo) => !todo.completed).length
    const completed = todos.length - pending

    const filteredTodos = todos.filter((todo) => {
        if (filter === "active") return !todo.completed
        if (filter === "completed") return todo.completed
        return true;
    });


    const addTodo = (newText: string) => {

        const newTodo = {
            id: (todosData.length + 1).toString(),
            text: newText,
            completed: true

        }
        return setTodos([newTodo, ...todos])
    }

    // toggleTodo
    const toggleTodo = (id: string) => {

        setTodos(todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))

    }
    //updateTodo
    const updateTodo = (id: string, newText: string) => {
        setTodos(todos.map((todo) => todo.id === id ? { ...todo, text: newText } : todo))
    }
    //deleteTodo
    const deleteTodo = (id: string) => {
        setTodos(todos.filter((todo) => todo.id !== id))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        addTodo(input.trim());
        setInput(" ")

    }

    if (todos.length === 0) {
        return (
            <div>
                <p>No todos to show</p>
            </div>
        )
    }
    return (
        <div className="w-full max-w-3xl mx-auto mt-6 mb-6">
            <header className='flex justify-between items-center px-4 '>
                <h1 className='text-3xl text-foreground'>Todo App </h1>
                <div>

                    <button onClick={() => setTheme(theme == "dark" ? "light" : "dark")}>
                        {theme === "dark" ? <Sun /> : <Moon />}
                        <button />
                    </button>

                </div>

            </header>

            <form onSubmit={handleSubmit}>
                <div className='relative mt-6' >
                    <input type="text" placeholder='Add todo ...' value={input} onChange={(e) => setInput(e.target.value)} className='w-full p-3 pr-12 bg-white border border-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all rounded-md' />
                    <button type="submit" disabled={!input.trim()} className="absolute top-1/2 right-2 -translate-y-1/2 text-foreground bg-background disabled:opacity-40 p-2">
                        <Plus className="w-6 h-6 " />
                    </button>
                </div>

            </form>

            <div className="mt-6 flex justify-between">
                <div className="text-sm text-foreground">
                    <span className="pr-2">{pending} Pending</span>
                    {completed > 0 && <span className='pr-2'>{completed} Completed</span>}
                </div>
                <div className='flex space-x-2 text-sm'>
                    <button onClick={() => setFilter("all")} className={`px-2 py-1 rounded-md transiion-colors ${filter === "all" ? "bg-[#ebe2e2] text-foreground" : "hover:bg-muted"}`}>All</button>
                    <button onClick={() => setFilter("active")} className={`px-2 py-1 rounded-md transiion-colors ${filter === "active" ? "bg-[#ebe2e2] text-foreground" : "hover:bg-muted"}`}>Active</button>
                    <button onClick={() => setFilter("completed")} className={`px-2 py-1 rounded-md transiion-colors ${filter === "completed" ? "bg-[#ebe2e2] text-foreground" : "hover:bg-muted"}`}>Completed</button>

                </div>

            </div>

            <ul className='mt-6'>
                {filteredTodos.map((todo) => (
                    <li key={todo.id} className='flex justify-between items-center'>
                        <div className='flex items-center gap-4'>
                            <button className={`flex justify-center items-center w-5 h-5 rounded-sm border transition-colors ${todo.completed ? "bg-[#fefbfb] border-foreground" : "border-muted hover:border-foreground "}`}
                                onClick={() => toggleTodo(todo.id)}>
                                {todo.completed && <Check />}
                            </button>
                            <p className='text-md'>{todo.text}</p>

                        </div>
                        <div>
                            <button className='text-foreground '>
                                <Trash className='w-6 h-6' />
                            </button>

                        </div>
                    </li>
                ))}

            </ul>


        </div>



    )
}

export default Home