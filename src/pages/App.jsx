import Navigation from "./home/header/Header";
import Profile from "./home/profile/Profile";
import About from "./home/about/About";
import Projects from "./home/projects/Projects";
import Contact from "./home/contact/Contact";
import Footer from './home/footer/Footer'


function App() {

    return (
        <div>

            <header>
                <Navigation />
            </header>

            <main>
                <Profile />
            </main>

            <section>
                <About />
            </section>

            <section>
                <Projects />
            </section>

            <section>
                <Contact />
            </section>

            <footer>
                <Footer />
            </footer>

        </div>
    );
};

export default App;