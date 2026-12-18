import projeto01 from '../../../assets/projeto_01.png';
import Reveal from '../components/Reveal'
import './Projects.css'



function Projects() {

    return (
        <Reveal>
            <div id='projetos' className="projects">
                <h1 className='projects__title'>
                    Meus Projetos
                </h1>

                <div className='projects__grid'>
                    <div className="projects__card">
                        <div className="card__img">
                            <img src={projeto01} alt="Imagem do primeiro projeto" />
                        </div>
                        <div className="card__content">
                            <p className='card__paragraph'>
                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque culpa distinctio odit nam eos excepturi cum, non numquam odio repudiandae, minima corporis aspernatur, hic placeat quae. Hic perspiciatis quae veritatis?
                            </p>
                        </div>
                    </div>
                    <div className="projects__card">
                        <div className="card__img">
                            <img src={projeto01} alt="Imagem do primeiro projeto" />
                        </div>
                        <div className="card__content">
                            <p className='card__paragraph'>
                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque culpa distinctio odit nam eos excepturi cum, non numquam odio repudiandae, minima corporis aspernatur, hic placeat quae. Hic perspiciatis quae veritatis?
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Reveal>
    );
};

export default Projects;