import { useState } from "react";
import "./Home.css";
import Card from "../../components/Card/Card";
import Header from "../../components/Header/Header";
const Home = () => {
  const [task, setTask] = useState([]);
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setTask([
      ...task,
      {
        name: name,
      },
    ]);
  };

  return (
    <div className="App">
      <Header/>
      <div className="form fond">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="nameTask"
            placeholder="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input className="submit" type="submit" value="create" />
        </form>
      </div>
      <div className="cards">
        <h2 className="titre">Mes Tâches :</h2>
        {task.map((task) => (
          <Card name={task.name} />
        ))}
      </div>
    </div>
  );
};

export default Home;
