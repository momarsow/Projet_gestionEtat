// Importation des hooks React
import { useState, useEffect } from "react";
// Importation du fichier CSS principal
import "./App.css";

// Définition du composant principal App
function App() {
  // État pour stocker la liste des tâches (tableau d'objets)
  const [tasks, setTasks] = useState([]);

  // États pour gérer les champs du formulaire
  const [taskName, setTaskName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null); // Pour savoir si on est en mode édition

  // Chargement des tâches depuis le localStorage au démarrage de l'application
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  // Sauvegarde des tâches dans le localStorage à chaque mise à jour
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Fonction pour ajouter une nouvelle tâche ou mettre à jour une tâche existante
  const handleAddOrUpdateTask = (e) => {
    e.preventDefault();
    // Vérification des champs (validation)
    if (!taskName.trim() || !taskDescription.trim()) {
      alert("Veuillez remplir le nom et la description de la tâche.");
      return;
    }

    if (editingTaskId !== null) {
      // Mode édition : mise à jour de la tâche
      const updatedTasks = tasks.map((task) =>
        task.id === editingTaskId
          ? { ...task, name: taskName, description: taskDescription }
          : task
      );
      setTasks(updatedTasks);
      setEditingTaskId(null);
    } else {
      // Mode ajout : création d'une nouvelle tâche
      const newTask = {
        id: Date.now(), // ID unique basé sur la date actuelle
        name: taskName,
        description: taskDescription,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    // Réinitialisation des champs du formulaire
    setTaskName("");
    setTaskDescription("");
  };

  // Fonction pour supprimer une tâche
  const handleDeleteTask = (id) => {
    if (confirm("Voulez-vous vraiment supprimer cette tâche ?")) {
      const updatedTasks = tasks.filter((task) => task.id !== id);
      setTasks(updatedTasks);
    }
  };

  // Fonction pour basculer l'état terminé/non terminé
  const handleToggleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Fonction pour activer le mode édition
  const handleEditTask = (task) => {
    setTaskName(task.name);
    setTaskDescription(task.description);
    setEditingTaskId(task.id);
  };

  return (
    <div className="App">
      <h1>Ma liste de tâches 📝</h1>

      {/* Formulaire d'ajout/modification */}
      <form onSubmit={handleAddOrUpdateTask} className="task-form">
        <input
          type="text"
          placeholder="Nom de la tâche"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description de la tâche"
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
        />
        <button type="submit">
          {editingTaskId !== null ? "Mettre à jour" : "Ajouter"}
        </button>
      </form>

      {/* Affichage des tâches */}
      <ul className="task-list">
        {tasks.length === 0 ? (
          <p>Aucune tâche pour le moment. Ajoutez-en une !</p>
        ) : (
          tasks.map((task) => (
            <li key={task.id} className={task.completed ? "completed" : ""}>
              <h3>{task.name}</h3>
              <p>{task.description}</p>
              <div className="buttons">
                <button onClick={() => handleToggleComplete(task.id)}>
                  {task.completed ? "Annuler" : "Terminer"}
                </button>
                <button onClick={() => handleEditTask(task)}>Modifier</button>
                <button onClick={() => handleDeleteTask(task.id)}>
                  Supprimer
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

// Export du composant App
export default App;
