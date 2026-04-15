import './App.css';
import Portfolio from './components/Portfolio';
import projects from './data/projects';

function App() {
  return (
    <div className="app">
      <Portfolio projects={projects} />
    </div>
  );
}

export default App;