import Acktualno from "../components/Acktualno";
import styles from "./Footer.module.scss";


const Footer = () => {
  return (
    <>
    <Acktualno/>
    <footer className={styles.GlobalContainerFooter}>
      <div className={styles.GlobalContainer01}>
        <div className={styles.ContainerOpisonie1}>
          <h2>Компания «РумТибет»</h2>
        </div>
        <div className={styles.ContainerOpisonie2}>
          <p>Его корни уходят в один фрагмент классической латыни 45 года н.э., 
            то есть более двух тысячелетий назад. Ричард МакКлинток, 
            профессор латыни из колледжа Hampden-Sydney.</p>
        </div>
        <div className={styles.ContainerOpisonie3}>
            <p>info@domain.com</p>
            <p>+7 (123) 456-78-90</p>
        </div>
        <div className={styles.ContainerOpisonie4}>

        </div>
      </div>


      <div className={styles.GlobalContainer02}>
       <div className={styles.ContainerOpisonie01}>
        <h2>Наши услуги</h2>
       </div>
       <div className={styles.ContainerOpisonie02}>
        <div className={styles.Putii}>
          <div className={styles.arrow}/>
          <p>Прогулки в горы летом</p>
        </div>
        <div className={styles.Putii}>
          <div className={styles.arrow}/>
          <p>Зимние походы в горы</p>
        </div>
         <div className={styles.Putii}>
          <div className={styles.arrow}/>
          <p>Посещение храмов в горах</p>
        </div>
         <div className={styles.Putii}>
          <div className={styles.arrow}/>
          <p>Экстремальные виды туризма</p>
        </div>
         <div className={styles.Putii}>
          <div className={styles.arrow}/>
          <p>Походы в джунглях Амазонии</p>
        </div>
         <div className={styles.Putii}>
          <div className={styles.arrow}/>
          <p>Поездка в Африку</p>
        </div>
       </div>
      </div>


      <div className={styles.GlobalContainer03}>
         <div className={styles.ContainerOpisonie001}>
            <h2>Важно для путешествий</h2>
         </div>
         <div className={styles.ContainerOpisonie002}>
          <div className={styles.PutiiBlok2}>
          <div className={styles.arrowBlok2}/>
          <p>Как собрать в долгий поход?</p>
        </div>  
        <div className={styles.PutiiBlok2}>
          <div className={styles.arrowBlok2}/>
          <p>Жизненно важные предметы для похода</p>
        </div>  
        <div className={styles.PutiiBlok2}>
          <div className={styles.arrowBlok2}/>
          <p>Медицинская страховка, гарантии безопасности</p>
        </div>  
        <div className={styles.PutiiBlok2}>
          <div className={styles.arrowBlok2}/>
          <p>Если вы врач - загляните сюда</p>
        </div>  
         </div>
      </div>
      
    </footer>
    <div className={styles.ContainerFinish}>
      <p>ИП Константинопольский К.К., 2023</p>
      <p>Политика обработки персональных данных</p>
      </div>
    </>
  )
}

export default Footer
