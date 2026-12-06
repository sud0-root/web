

import { plants } from "./data";
import PlantCatalog from "./components/PlantCatalog";
import "./index.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Green Home — Интерактивный каталог</h1>
      </header>
      <main className="app-main">
        <PlantCatalog plants={plants} />
      </main>
    </div>
  );
}

export default App;

