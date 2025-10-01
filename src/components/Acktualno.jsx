import styles from "./Acktualno.module.scss";


const Acktualno = () => {
  return (
    <div className={styles.GlobalContayner}>
      <div className={styles.ContainerText}>
        <p>актуально</p>
        <h2>Получайте полезные рассылки о путешествиях</h2>
      </div>
      <div>
      <div className={styles.ContainerRegistion}>
        <div className={styles.Registion}>
       <h4>Введите e-mail адрес</h4>
       <input type="email" placeholder="name@domain.com" />
        </div>
        <div className={styles.ContainerButton}>
            <button>Подписаться на новости</button>
        </div>
        
      </div>
      <div className={styles.Text}>
        <p>подписываясь на новости, вы автоматически соглашаетесь с условиями обработки 
            персональных данных и правилами рекламных рассылок</p>
      </div>
       
      </div>
    </div>
  )
}

export default Acktualno
