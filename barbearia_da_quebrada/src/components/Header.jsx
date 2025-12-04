import styles from './Header.module.css'
import logo from '../assets/logo.png'

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <img src={logo} alt="Logo Barbearia" />
          <span>Barbearia da Quebrada</span>
        </div>
        <nav className={styles.nav}>
          <ul>
            <li><a href="#inicio">Início</a></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
