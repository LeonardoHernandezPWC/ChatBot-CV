import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

function App() {
    return (
        <div className='app'>
            <main>
                <Hero />
                <div className='content-below'>
                    <About />
                    <Education />
                    <Skills />
                    <Contact />
                </div>
                <Chatbot />
            </main>
            <Footer />
        </div>
    );
}

export default App;
