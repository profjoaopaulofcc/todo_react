import React, { useState, useEffect } from "react";
import "./TaskForm.css";
import { RiAddLine, RiEdit2Line } from "react-icons/ri";

function TaskForm({ addTask, editingTask, tasks }) {
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState("low");

  useEffect(() => {
    if (editingTask !== null && tasks && tasks.length > editingTask) {
      // Se estamos editando, preencha os valores da tarefa
      const taskToEdit = tasks[editingTask];
      setTaskName(taskToEdit.name);
      setPriority(taskToEdit.priority);
    } else {
      // Se não estamos editando ou a tarefa não existe, limpe o formulário
      setTaskName("");
      setPriority("low");
    }
  }, [editingTask, tasks]);

  const handleTaskNameChange = (e) => {
    setTaskName(e.target.value);
  };

  const handlePriorityChange = (e) => {
    setPriority(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskName.trim() === "") return;

    addTask({ name: taskName, priority });
    setTaskName("");
    setPriority("low");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome da Tarefa"
        value={taskName}
        onChange={handleTaskNameChange}
      />
      <select value={priority} onChange={handlePriorityChange}>
        <option value="low">Baixa Prioridade</option>
        <option value="medium">Média Prioridade</option>
        <option value="high">Alta Prioridade</option>
      </select>
      <button type="submit">
        {editingTask !== null ? (
          <>
            <RiEdit2Line /> Atualizar Tarefa
          </>
        ) : (
          <>
            <RiAddLine /> Adicionar Tarefa
          </>
        )}{" "}
      </button>
    </form>
  );
}

export default TaskForm;
