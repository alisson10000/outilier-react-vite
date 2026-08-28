import { Mail, MapPin, Phone, Menu } from 'lucide-react'
import Logo from './Logo'

export default function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__content">
          <span><Mail size={13}/> contato@outlierengenharia.com.br</span>
          <span><Phone size={13}/> (11) 99999-9999</span>
          <span className="topbar__push"><MapPin size={13}/> Rua das Engenharias, 123 - São Paulo/SP</span>
        </div>
      </div>

      <div className="nav-wrap">
        <div className="container navbar">
          <Logo />
          <nav className="navlinks" aria-label="Navegação principal">
            <a className="active" href="#inicio">INÍCIO</a>
            <a href="#sobre">SOBRE NÓS</a>
            <a href="#servicos">SERVIÇOS</a>
            <a href="#portfolio">PORTFÓLIO</a>
            <a href="#blog">BLOG</a>
            <a href="#contato">CONTATO</a>
          </nav>
          <a className="btn btn--primary nav-cta" href="#contato">SOLICITE UM ORÇAMENTO</a>
          <button className="menu-btn" aria-label="Abrir menu"><Menu/></button>
        </div>
      </div>
    </header>
  )
}
