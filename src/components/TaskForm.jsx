// TaskForm.jsx
import { useState } from "react";

// Composant formulaire pour ajouter des tâches
function TaskForm({ addTask }) {
  // États locaux pour gérer le nom et la description d'une tâche
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Soumettre le formulaire pour ajouter une tâche
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      alert("Veuillez remplir tous les champs");
      return;
    }
    // Création d'une nouvelle tâche
    const newTask = {
      id: Date.now(), // Générer un ID unique basé sur la date
      name,
      description,
      done: false, // Par défaut, la tâche n'est pas terminée
    };
    addTask(newTask);
    setName(""); // Réinitialiser le formulaire
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Nom de la tâche"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default TaskForm;
