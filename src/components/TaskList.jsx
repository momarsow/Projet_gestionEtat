// TaskList.jsx
import TaskItem from "./TaskItem";

// Composant qui affiche la liste des tâches
function TaskList({ tasks, deleteTask, updateTask, toggleTaskDone }) {
  if (tasks.length === 0) {
    return <p>Aucune tâche pour le moment !</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          updateTask={updateTask}
          toggleTaskDone={toggleTaskDone}
        />
      ))}
    </div>
  );
}

export default TaskList;
