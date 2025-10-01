import styles from "./TravelBlog.module.scss";


const TravelBlog = () => {
  return (
    <div className={styles.GlobalContainer}>
      <div className={styles.ContainerText}>
         <p>делимся впечатлениями</p>
         <h2>Блог о путешествиях</h2>
      </div>
      <div className={styles.ContainerInformation}>
        <div className={styles.Container1}>
          <div className={styles.ContainerImg}>
             <img src="/imgess/PopularFoto1.png" alt="" />
          </div>
          <div className={styles.Container2}>
            <div className={styles.ContainerStatie1}>
              <h2>Красивая Италя, какая она в реальности?</h2>
            </div>
            <div className={styles.ContainerStatie2}>
              <p>Для современного мира базовый вектор развития предполагает 
                независимые способы реализации соответствующих условий активизации.</p>
            </div>
            <div className={styles.ContainerStatie3}>
              <p>01/04/2023</p>
              <a>читать статью</a>
            </div>
          </div>
        </div>
         
         
         <div className={styles.Container1}>
          <div className={styles.ContainerImg}>
             <img src="/imgess/PopularFoto2.png" alt="" />
          </div>
          <div className={styles.Container2}>
            <div className={styles.ContainerStatie1}>
              <h2>Долой сомнения! Весь мир открыт для вас!</h2>
            </div>
            <div className={styles.ContainerStatie2}>
              <p>Для современного мира базовый вектор развития предполагает независимые способы 
                реализации соответствующих условий активизации ... независимые способы реализации 
                соответствующих  { /* условий активизации ...Для современного мира базовый вектор развития 
                предполагает независимые способы реализации соответствующих условий активизации ... 
                независимые способы реализации соответствующих условий активизации */ } ...</p>
            </div>
            <div className={styles.ContainerStatie3}>
              <p>01/04/2023</p>
              <a>читать статью</a>
            </div>
          </div>
        </div>
        


         <div className={styles.Container1}>
          <div className={styles.ContainerImg}>
             <img src="/imgess/PopularFoto3.png" alt="" />
          </div>
          <div className={styles.Container2}>
            <div className={styles.ContainerStatie1404}>
              <h2>Как подготовиться к путешествию в одиночку? </h2>
            </div>
            <div className={styles.ContainerStatie2404}>
              <p>Для современного мира базовый вектор развития предполагает.</p>
            </div>
            <div className={styles.ContainerStatie3}>
              <p>01/04/2023</p>
              <a>читать статью</a>
            </div>
          </div>
        </div>
        


         <div className={styles.Container1}>
          <div className={styles.ContainerImg}>
             <img src="/imgess/PopularFoto4.png" alt="" />
          </div>
          <div className={styles.Container2}>
            <div className={styles.ContainerStatie1}>
              <h2>Индия ... летим?</h2>
            </div>
            <div className={styles.ContainerStatie2}>
              <p>Для современного мира базовый.</p>
            </div>
            <div className={styles.ContainerStatie3}>
              <p>01/04/2023</p>
              <a>читать статью</a>
            </div>
          </div>
        </div>
      </div>
      <button>Другие материалы</button>
    </div>
  )
}

export default TravelBlog
