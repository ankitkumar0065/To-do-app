import { useState } from "react";
import AppName from "./components/AppName";
import AddTODO from "./components/AddTODO";
import TodoItem from "./components/TodoItem";
import "./App.css";

function App() {
  // Initial sample items (chaaho to khaali [] se start karo)
  const [todos, setTodos] = useState([]);

  // Naya todo add
  const handleAdd = (name, date) => {
    const newTodo = {
      id: Date.now() + Math.floor(Math.random() * 1000), // unique-ish
      name,
      date: date || "", // date optional
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  // Delete by id
  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="background-color">
      <AppName />
      <AddTODO onAdd={handleAdd} />

      {/* List area */}
      <div className="container">
        {todos.length === 0 ? (
          <p className="text-center text-muted empty-message">
            Add Your plans here..!{" "}
          </p>
        ) : (
          todos.map((t) => (
            <TodoItem
              key={t.id}
              id={t.id}
              name={t.name}
              date={t.date}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
