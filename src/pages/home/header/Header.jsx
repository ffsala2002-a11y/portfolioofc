import './Header.css';

import { useState, useEffect, useRef } from 'react';

function Navigation() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigationRef = useRef(null);


    useEffect(() => {
        function handleClickOutside(event) {
            if (
                navigationRef.current &&
                !navigationRef.current.contains(event.target)
            ) {
                setMenuOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <nav className="navigation" ref={navigationRef}>

            <button
                className={`navigation__toggle ${menuOpen ? 'active' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Abrir ou fechar menu"
                aria-expanded={menuOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <ul className={`navigation__list ${menuOpen ? 'active' : ''}`}>

                <li className="navigation__item">
                    <a href="#inicio" className="navigation__link">
                        <i class="fa-solid fa-house"></i>
                        Início
                    </a>
                </li>

                <li className="navigation__item">
                    <a href="#sobre" className="navigation__link">
                        <i class="fa-solid fa-circle-info"></i>
                        Sobre
                    </a>
                </li>

                <li className="navigation__item">
                    <a href="#projetos" className="navigation__link">
                        <i class="fa-solid fa-gear"></i>
                        Projetos
                    </a>
                </li>

                <li className="navigation__item">
                    <a href="#contato" className="navigation__link">
                        <i class="fa-solid fa-phone"></i>
                        Contato
                    </a>
                </li>

            </ul>
        </nav>
    );
}

export default Navigation;

