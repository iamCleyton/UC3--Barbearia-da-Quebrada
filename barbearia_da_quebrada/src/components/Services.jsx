import styles from './Services.module.css'

function Services() {
  const servicos = [
    { nome: 'Corte Masculino', preco: 'R$ 35', desc: 'Degradê, navalhado, social' },
    { nome: 'Barba', preco: 'R$ 25', desc: 'Aparada e desenhada' },
    { nome: 'Corte + Barba', preco: 'R$ 50', desc: 'Combo completo' },
    { nome: 'Sobrancelha', preco: 'R$ 15', desc: 'Design masculino' },
  ]

  return (
    <section id="servicos" className={styles.services}>
      <div className={styles.container}>
        <h2>Nossos Serviços</h2>
        <div className={styles.grid}>
          {servicos.map((servico, index) => (
            <div key={index} className={styles.card}>
              <h3>{servico.nome}</h3>
              <p className={styles.desc}>{servico.desc}</p>
              <span className={styles.preco}>{servico.preco}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
