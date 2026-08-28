import { Building2, Snowflake, Zap, HardHat, CheckCircle2, MessageCircle } from 'lucide-react'
import serviceClimateImage from '../assets/images/service-climate.jpg'
import serviceElectricImage from '../assets/images/service-electric.jpg'
import serviceEngineeringImage from '../assets/images/service-engineering.jpg'
import serviceProjectsImage from '../assets/images/service-projects.jpg'

const services = [
  {
    title: 'PROJETOS E REFORMAS',
    icon: Building2,
    image: serviceProjectsImage,
    text: 'Desenvolvemos projetos personalizados e executamos reformas com qualidade, funcionalidade e dentro do prazo.',
    items: ['Projetos arquitetônicos', 'Projetos estruturais', 'Acompanhamento de obras', 'Reformas residenciais e comerciais'],
  },
  {
    title: 'REFRIGERAÇÃO E CLIMATIZAÇÃO',
    icon: Snowflake,
    image: serviceClimateImage,
    text: 'Soluções completas em climatização para ambientes residenciais, comerciais e industriais.',
    items: ['Chiller', 'Fan coil', 'VRF / VRV', 'Split e Multi Split'],
  },
  {
    title: 'ELÉTRICA EM GERAL',
    icon: Zap,
    image: serviceElectricImage,
    text: 'Serviços elétricos completos, com segurança, qualidade e conformidade com as normas.',
    items: ['Instalações elétricas', 'Manutenção preventiva e corretiva', 'Quadros de distribuição', 'SPDA e aterramento'],
  },
  {
    title: 'ENGENHARIA COMPLETA',
    icon: HardHat,
    image: serviceEngineeringImage,
    text: 'Integramos soluções em diversas áreas da engenharia para entregar resultados eficientes e inteligentes.',
    items: ['Planejamento', 'Consultoria técnica', 'Gestão de obras', 'Soluções personalizadas'],
  },
]

export default function Services() {
  return (
    <section id="servicos" className="section services">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">NOSSOS SERVIÇOS</span>
          <h2>Soluções completas para o seu projeto</h2>
        </div>

        <div className="service-grid">
          {services.map(({ title, icon: Icon, image, text, items }) => (
            <article className="service-card" key={title}>
              <div className="service-card__image" style={{ backgroundImage: `url("${image}")` }}>
                <span className="service-card__icon"><Icon size={23}/></span>
              </div>
              <div className="service-card__body">
                <h3>{title}</h3>
                <p>{text}</p>
                <ul>
                  {items.map(item => <li key={item}><CheckCircle2 size={14}/>{item}</li>)}
                </ul>
                <a className="whatsapp-btn" href="#contato"><MessageCircle size={18}/> FALAR PELO WHATSAPP</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
