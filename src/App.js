import Sidebar from './app/component/Sidebar';
import About from './app/component/about';
import Capabilities from './app/component/Capabilities';
import Project from './app/component/Project';
import Experience from './app/component/experience';
import Contact from './app/component/contact';

function App() {
  return (
    <div>
      <Sidebar />
      <About />
      <Capabilities />
      <Project />
      <Experience />
      <Contact />
    </div>
  );
}

export default App;