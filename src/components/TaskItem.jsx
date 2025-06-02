// TaskItem.jsx
import { useState } from "react";

// Composant pour afficher et gérer une tâche individuelle
function TaskItem({ task, deleteTask, updateTask, toggleTaskDone }) {
  // State pour activer le mode édition
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(task.name);
  const [editedDescription, setEditedDescription] = useState(task.description);

  // Sauvegarder les modifications d'une tâche
  const handleSave = () => {
    if (!editedName.trim() || !editedDescription.trim()) {
      alert("Veuillez remplir tous les champs");
      return;
    }
    updateTask({ ...task, name: editedName, description: editedDescription });
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.done ? "done" : ""}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
          />
          <input
            type="text"
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
          />
          <button onClick={handleSave}>Sauvegarder</button>
          <button onClick={() => setIsEditing(false)}>Annuler</button>
        </>
      ) : (
        <>
          <h3>{task.name}</h3>
          <p>{task.description}</p>
          <div className="buttons">
            <button onClick={() => setIsEditing(true)}>Modifier</button>
            <button onClick={() => toggleTaskDone(task.id)}>
              {task.done ? "Annuler" : "Terminer"}
            </button>
            <button
              onClick={() => {
                if (confirm("Voulez-vous vraiment supprimer cette tâche ?")) {
                  deleteTask(task.id);
                }
              }}
            >
              Supprimer
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskItem;
