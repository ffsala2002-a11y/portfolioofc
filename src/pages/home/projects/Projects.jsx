
import projeto01 from '../../../assets/projeto_01.png';
import Reveal from '../components/Reveal';
import './Projects.css';

function Projects() {

    return (
        <Reveal>
            <div id='projetos' className="projects">
                <h1 className='projects__title'>
                    Meus Projetos
                </h1>

                <div className='projects__grid'>

                    <a
                        href="https://alteracaodepreco.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="projects__link"
                    >
                        <div className="projects__card">

                            <div className="card__img">
                                <img
                                    src={projeto01}
                                    alt="Imagem do primeiro projeto"
                                />
                            </div>

                            <div className="card__content">
                                <p className='card__paragraph'>
                                    AUG - ALTERAÇÕES DE PREÇOS <br />
                                    Desenvolvi esse sistema para a empresa
                                    Armazém Paraíba com o intuito de fazer
                                    comparação e controle de reajustes de preços.
                                    O sistema compara duas tabelas Ex: TAB 01/01/26[8hrs].txt - TAB 30/12/25[16hrs].txt, 
                                    Sempre vendo registros novos com anteriores,
                                    identificando o que mudou (preço, saldo e entrada).
                                </p>
                                <span className="card__badge">
                                    Clique aqui <span>↗</span>
                                </span>
                            </div>

                        </div>
                    </a>

                </div>
            </div>
        </Reveal>
    );
}

export default Projects;
