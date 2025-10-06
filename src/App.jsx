import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Kuliner from './components/Kuliner'; // <-- 1. IMPORT
import PopularChoice from './components/PopularChoice';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Kuliner /> {/* <-- 2. GUNAKAN */}
      <PopularChoice />
    </>
  );
}

export default App;