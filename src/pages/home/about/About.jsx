import './About.css';
import Reveal from '../components/Reveal'


function About() {

    return (
        <Reveal>
            <div id='sobre' className="about">
                <h1 className="about__title">
                    Sobre Mim
                </h1>
                <div className="about__content">
                    <p className="content__Paragraph">
                        Sou desenvolvedor web, apaixonado por tecnologia e criação de soluções digitais.
                        Estou sempre aprendendo e aprimorando minhas habilidades para desenvolver projetos modernos, funcionais e responsivos.
                    </p>
                </div>
            </div>
        </Reveal>
    );
};

export default About;