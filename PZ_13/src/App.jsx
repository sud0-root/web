

import { plants } from "./data";
import PlantList from "./components/PlantList";
import ItemStats from "./components/ItemStats";
import "./index.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Green Home — Каталог растений</h1>
      </header>
      <main className="app-main">
        <ItemStats plants={plants} />
        <PlantList plants={plants} />
      </main>
    </div>
  );
}

export default App;

