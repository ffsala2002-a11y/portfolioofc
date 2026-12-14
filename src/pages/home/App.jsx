import Navigation from "./header/Header";
import Profile from "./profile/Profile";
import About from "./about/About";
import Projects from "./projects/Projects";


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

        </div>
    );
};

export default App;