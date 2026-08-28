import logoImage from '../assets/images/logo.png'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className={`brand ${light ? 'brand--light' : ''}`} aria-label="Outlier Engenharia - inÃ­cio">
      <img className="brand__mark" src={logoImage} alt="" aria-hidden="true" />
      <span className="brand__text">
        <strong>OUTLIER</strong>
        <small>ENGENHARIA</small>
      </span>
    </a>
  )
}
