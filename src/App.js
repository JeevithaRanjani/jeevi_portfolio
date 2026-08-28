import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './app/component/Navbar';
import Sidebar from './app/component/Sidebar';
import About from './app/component/about';
import Capabilities from './app/component/Capabilities';
import Project from './app/component/Project';
import Experience from './app/component/experience';
import Contact from './app/component/contact';

const Page = ({ children }) => (
  <>
    <Navbar />
    <main className="pt-20">{children}</main>
  </>
);

const Home = () => (
  <Page>
    <Sidebar />
    <About />
    <Capabilities />
    <Project />
    <Experience />
    <Contact />
  </Page>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Page><About /></Page>} />
        <Route path="/capabilities" element={<Page><Capabilities /></Page>} />
        <Route path="/projects" element={<Page><Project /></Page>} />
        <Route path="/experience" element={<Page><Experience /></Page>} />
        <Route path="/contact" element={<Page><Contact /></Page>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;