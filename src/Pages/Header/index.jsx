import './style.css'
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/metaday_logo.png'

const Header = () => {
    const location = useLocation()
    
    return (
        <header className="header">
            <div className="brand">       
                <div className="logo">
                    <img src={logo} alt="Metaday Logo"/>
                </div> 
                <h1>Metaday</h1>
            </div>
            <nav className="top-nav">
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                <Link to="/sobre" className={location.pathname === '/sobre' ? 'active' : ''}>Sobre</Link>
                <Link to="/programacao" className={location.pathname === '/programacao' ? 'active' : ''}>Programacao</Link>
            </nav>
        </header>
    )
}

export default Header
