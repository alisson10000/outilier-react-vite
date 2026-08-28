import { BadgeCheck, Headphones, ShieldCheck, Target } from 'lucide-react'
import aboutImage from '../assets/images/about.jpg'

const qualities = [
  { icon: ShieldCheck, title: 'SEGURANÇA', text: 'Trabalhamos de acordo com as normas e boas práticas.' },
  { icon: BadgeCheck, title: 'QUALIDADE', text: 'Materiais e serviços de alta qualidade em cada projeto.' },
  { icon: Target, title: 'COMPROMISSO', text: 'Prazos cumpridos e foco total na entrega.' },
  { icon: Headphones, title: 'ATENDIMENTO', text: 'Suporte próximo em todas as etapas.' },
]

export default function About() {
  return (
    <section id="sobre" className="section about">
      <div className="container about__grid">
        <div className="about__photo">
          <img
            src={aboutImage}
            alt="Engenheiros acompanhando uma obra"
          />
          <div className="about__badge">
            <span>Equipe qualificada e comprometida com a excelência em cada detalhe.</span>
          </div>
        </div>

        <div className="about__content">
          <span className="eyebrow">SOBRE NÓS</span>
          <h2>Compromisso com qualidade, segurança e resultado</h2>
          <p>
            A Outlier Engenharia nasceu para oferecer soluções completas e inteligentes
            em engenharia, com foco na satisfação dos nossos clientes.
          </p>
          <div className="quality-grid">
            {qualities.map(({ icon: Icon, title, text }) => (
              <div className="quality" key={title}>
                <span><Icon size={22}/></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
