import { ArrowRight, Play } from 'lucide-react'
import heroImage from '../assets/images/hero.jpg'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div
        className="hero__image"
        aria-hidden="true"
        style={{ backgroundImage: `linear-gradient(90deg,rgba(4,22,45,.05),rgba(4,22,45,.05)), url(${heroImage})` }}
      />
      <div className="hero__overlay" />
      <div className="container hero__content">
        <div className="hero__copy">
          <span className="eyebrow">SOLUÇÕES COMPLETAS EM ENGENHARIA</span>
          <h1>Projetos, reformas e instalações com qualidade e segurança</h1>
          <p>
            Atuamos com excelência em engenharia civil, refrigeração,
            climatização e elétrica para residências, comércios e indústrias.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#contato">SOLICITE UM ORÇAMENTO <ArrowRight size={16}/></a>
            <a className="btn-link" href="#servicos"><span className="play"><Play size={14} fill="currentColor"/></span> CONHEÇA NOSSOS SERVIÇOS</a>
          </div>
        </div>
      </div>
    </section>
  )
}
