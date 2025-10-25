import './style.css'
// import { Link, useLocation } from 'react-router-dom'
// import logo from '../../assets/metaday_logo.png'
import Crisbom from '../../assets/crisbom_logo.png'
import EscolaSaga from '../../assets/escolasaga_logo.jpg'
import CNA from '../../assets/logo-cna-idiomas.webp'
import KissFM from '../../assets/Logotipo_da_Kiss_FM.png'
import ZapBurger from '../../assets/logo_zapburger.png'
import EmailPop from '../../assets/email_pop.jpeg'

const Footer = () => {
    // const location = useLocation()
    
    return (
        <footer id="parceiros">
            <div class="parceiros">
                <p class="parceiros">Parceiros desse ano: </p>
                <img src={Crisbom} alt="Logo Crisbom" class="logos"/>
                <img src={EscolaSaga} alt="Logo Escola Saga" class="logos"/>
                <img src={CNA} alt="Logo CNA Idiomas" class="cna"/>
                <img src={KissFM} alt="Logo Kiss FM" class="logos"/>
                <img src={ZapBurger} alt="Logo ZapBurger" class="logos"/>
                <img src={EmailPop} alt="Logo Email.Pop" class="logos"/>
                <p class="parceiros">© 2025 Metaday Fatec — By Esdras Rocumback</p>
            </div>
        </footer>
    )
}

export default Footer
