import styles from './Footer.module.css'

function Footer() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.info}>
          <h3>Barbearia da Quebrada</h3>
          <p>Rua da Comunidade, 123</p>
          <p>São Paulo - SP</p>
        </div>
        <div className={styles.contato}>
          <h4>Contato</h4>
          <p>📱 (11) 99999-9999</p>
          <p>📍 Segunda a Sábado: 9h às 20h</p>
        </div>
        <div className={styles.social}>
          <h4>Redes Sociais</h4>
          <p>@barbearia_da_quebrada</p>
        </div>
      </div>
      <div className={styles.copy}>
        <p>© 2025 Barbearia da Quebrada. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
