import React, { useState, useEffect } from "react";
import "./App.css";
import { AiFillCheckCircle } from "react-icons/ai";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import axios from "axios"; // Importe o Axios

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const API_BASE_URL = "ENDEREÇO DA SUA API AQUI"; // Substitua pela URL da sua API
  const TASKS_API_URL = `${API_BASE_URL}/tasks`;

  useEffect(() => {
    // Busque todas as tarefas ao carregar o componente
    axios
      .get(TASKS_API_URL)
      .then((response) => setTasks(response.data))
      .catch((error) => console.error(error));
  }, []);

  const addTask = (newTask) => {
    if (editingTask !== null) {
      // Se estamos editando, atualize a tarefa existente
      const taskToEdit = tasks[editingTask];
      const updatedTask = { ...taskToEdit, ...newTask };
      const taskUrl = `${TASKS_API_URL}/${taskToEdit.id}`;

      axios
        .put(taskUrl, updatedTask)
        .then((response) => {
          const updatedTasks = [...tasks];
          updatedTasks[editingTask] = response.data;
          setTasks(updatedTasks);
          setEditingTask(null); // Limpe o estado de edição
        })
        .catch((error) => console.error(error));
    } else {
      // Caso contrário, adicione uma nova tarefa
      axios
        .post(TASKS_API_URL, newTask)
        .then((response) => {
          setTasks([...tasks, response.data]);
        })
        .catch((error) => console.error(error));
    }
  };

  const removeTask = (index) => {
    const taskToRemove = tasks[index];
    const taskUrl = `${TASKS_API_URL}/${taskToRemove.id}`;

    axios
      .delete(taskUrl)
      .then(() => {
        const updatedTasks = [...tasks];
        updatedTasks.splice(index, 1);
        setTasks(updatedTasks);
        if (editingTask === index) {
          setEditingTask(null); // Limpe o estado de edição se a tarefa removida estava sendo editada
        }
      })
      .catch((error) => console.error(error));
  };

  const updateTask = (index) => {
    setEditingTask(index);
  };

  return (
    <div className="app">
      <h1 className="app-title">
        <AiFillCheckCircle className="app-icon" /> Lista de Tarefas
      </h1>
      <TaskForm addTask={addTask} editingTask={editingTask} tasks={tasks} />
      <div className="task-list-container">
        <TaskList
          tasks={tasks}
          removeTask={removeTask}
          updateTask={updateTask}
        />
      </div>
    </div>
  );
}

export default App;
