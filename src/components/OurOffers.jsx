import styles from "./OurOffers.module.scss";


const OurOffers = () => {
  return (
    <div className={styles.GlobalContainer}>
      <div className={styles.ContainerText}>
        <div className={styles.ContainerTextName}>
            <p>наше предложение</p>
            <h2>Лучшие программы для тебя</h2>
        </div>
        <div className={styles.ContainerTextUP}>
            <span>
                Его корни уходят в один фрагмент классической латыни 45 года н.э., 
                то есть более двух тысячелетий назад. Ричард МакКлинток, профессор латыни из колледжа.
            </span>
        </div>
        <div className={styles.ContainerCatigori}>
            <img src="/imgess/Group16.png" alt="" />
            <div className={styles.ContainerCatigoriText}> 
                <h4>Опытный гид</h4>
                <p>
                    Для современного мира базовый вектор развития предполагает 
                    независимые способы реализации соответствующих условий активизации.
                </p>
            </div>
        </div>
        <div className={styles.ContainerCatigori}>
            <img src="/imgess/Group17.png" alt="" />
            <div className={styles.ContainerCatigoriText}>
                <h4>Безапасный поход</h4>
                <p>
                    Для современного мира базовый вектор развития предполагает независимые 
                    способы реализации соответствующих условий активизации.
                </p>
            </div>
        </div>
        <div className={styles.ContainerCatigori}>
            <img src="/imgess/Group18.png" alt="" />
            <div className={styles.ContainerCatigoriText}>
                <h4>Лояльные цены</h4>
                <p>
                    Для современного мира базовый вектор развития предполагает независимые 
                    способы реализации соответствующих условий активизации.
                </p>
            </div>
        </div>
       
        <button>Стоимость программ</button>
      </div>
      <div className={styles.ContainerImg}>
          <img src="/imgess/Rectangle8.png" alt="" />
          <img src="/imgess/Rectangle9.png" alt="" />
          <img src="/imgess/Rectangle10.png" alt="" />
          <img src="/imgess/Rectangle11.png" alt="" />
      </div>
    </div>
  )
}

export default OurOffers
