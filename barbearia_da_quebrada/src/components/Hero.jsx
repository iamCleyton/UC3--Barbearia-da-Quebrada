import styles from './Hero.module.css'
import heroImg from '../assets/hero-barber.jpg'

function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <img src={heroImg} alt="Barbearia" className={styles.bgImage} />
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1>Barbearia da Quebrada</h1>
        <p>Estilo e atitude direto da comunidade</p>
        <a href="https://wa.me/5511999999999" className={styles.btn}>
          Agendar Horário
        </a>
      </div>
    </section>
  )
}

export default Hero
