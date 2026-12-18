import myPhoto from '../../../assets/Diego.png';
import Reveal from '../components/Reveal'
import './Profile.css';



function Profile() {

    return (
        <Reveal>
            <div id='inicio' className='main'>
                <img className='main__img' src={myPhoto} alt="" />
                <div className='main__content'>
                    <h1 className='content__title'>Diego Silva</h1>
                    <p className='content__sub-title'>Desenvolvimento Web</p>
                </div>
            </div>
        </Reveal>
    );
};

export default Profile;