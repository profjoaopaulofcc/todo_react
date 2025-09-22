import React from "react";
import "./TaskList.css";
import {
  AiOutlineFileText,
  AiFillExclamationCircle,
  AiFillEdit
} from "react-icons/ai";

function TaskList({ tasks, removeTask, updateTask }) {
  const priorityLabels = {
    low: "Baixa",
    medium: "Média",
    high: "Alta"
  };

  return (
    <table className="task-table">
      <thead>
        <tr>
          <th className="task-header">
            <AiOutlineFileText className="header-icon" /> Tarefa
          </th>
          <th>
            <AiFillExclamationCircle className="header-icon" /> Prioridade
          </th>
          <th>
            <AiFillEdit className="header-icon" /> Ações
          </th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task, index) => (
          <tr key={index}>
            <td className={`task-cell`}>{task.name}</td>
            <td>
              <span className={`priority-dot priority-${task.priority}`} />
              {priorityLabels[task.priority]}
            </td>
            <td>
              <button
                className="remove-button"
                onClick={() => removeTask(index)}
              >
                Remover
              </button>
              <button
                className="update-button"
                onClick={() => updateTask(index)}
              >
                Atualizar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TaskList;
