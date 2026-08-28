import { ClipboardCheck } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contato" className="cta">
      <div className="container cta__content">
        <div className="cta__text">
          <ClipboardCheck size={34}/>
          <div>
            <h2>Vamos tirar seu projeto do papel?</h2>
            <p>Fale com nossa equipe e solicite um orçamento sem compromisso.</p>
          </div>
        </div>
        <a className="btn btn--primary" href="mailto:contato@outlierengenharia.com.br">SOLICITE UM ORÇAMENTO</a>
      </div>
    </section>
  )
}
