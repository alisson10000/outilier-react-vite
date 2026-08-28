import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p>Soluções completas em engenharia para construir, reformar e crescer.</p>
        </div>
        <div>
          <h3>LINKS RÁPIDOS</h3>
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#servicos">Serviços</a>
          <a href="#portfolio">Portfólio</a>
        </div>
        <div>
          <h3>SERVIÇOS</h3>
          <a href="#servicos">Projetos e Reformas</a>
          <a href="#servicos">Refrigeração e Climatização</a>
          <a href="#servicos">Elétrica em Geral</a>
          <a href="#servicos">Engenharia Completa</a>
        </div>
        <div>
          <h3>CONTATO</h3>
          <span><Phone size={14}/> (11) 99999-9999</span>
          <span><Mail size={14}/> contato@outlierengenharia.com.br</span>
          <span><MapPin size={14}/> Rua das Engenharias, 123 - São Paulo/SP</span>
        </div>
      </div>
      <div className="footer__bottom">© 2026 Outlier Engenharia. Todos os direitos reservados.</div>
    </footer>
  )
}
