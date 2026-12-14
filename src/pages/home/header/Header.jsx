import './Header.css';



function Header() {

    return (
        <nav className='navigation'>
            <ul className='navigation__list'>
                <li className='navigation__item'>
                    <a href='#inicio' className='navigation__link'>
                        Início
                    </a>
                </li>
                <li className='navigation__item'>
                    <a href='#sobre' className='navigation__link'>
                        Sobre
                    </a>
                </li>
                <li className='navigation__item'>
                    <a href='#projetos' className='navigation__link'>
                        Projetos
                    </a>
                </li>
                <li className='navigation__item'>
                    <a href='#contato' className='navigation__link'>
                        Contato
                    </a>
                </li>
            </ul>
        </nav>
    );
};

export default Header;