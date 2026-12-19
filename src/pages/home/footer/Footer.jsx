import './Footer.css'


function Footer() {

    return (
        <div className='footer-container'>
            <div className='footer__content'>
                <div className='footer__contacts'>
                    <a href="https://www.linkedin.com/in/diegodasilvasantos33"
                        target='_blank'
                        rel="noopener noreferrer">
                        <i class="fa-brands fa-square-linkedin"></i>
                    </a>
                    <a href="https://github.com/ffsala2002-a11y"
                        target='_blank'
                        rel='noopener noreferrer'>
                        <i class="fa-brands fa-square-github"></i>
                    </a>
                </div>

                <p>©2026 - diegosilvaportfolioofc</p>
            </div>
        </div>
    )
}


export default Footer