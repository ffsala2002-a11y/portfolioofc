import Navigation from "./header/Header";
import Profile from "./profile/Profile";
import About from "./about/About";
import Projects from "./projects/Projects";
import Contact from "./contact/Contact";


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

        </div>
    );
};

export default App;