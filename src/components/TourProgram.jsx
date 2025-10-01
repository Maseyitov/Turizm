import styles from "./TourProgram.module.scss";

const TourProgram = () => {
  return (
    <div className={styles.GlobalContainer}>
      <div className={styles.ContainerFoto}>
        <img className={styles.img1} src="/imgess/Rectangle5.png" alt="" />
        <img className={styles.img2} src="/imgess/Rectangle4.png" alt="" />
      </div>
      <div className={styles.ContainerText}>
         <div className={styles.ContainerText2}>
            <p>о нашем походе</p>
            <h2>Исследуйте все горные массивы <br/> мира вместе с нами</h2>
         </div>
         <div className={styles.ContainerText3}>
            <p>
                Его корни уходят в один фрагмент классической латыни 45 года н.э., 
                то есть более двух тысячелетий назад. Ричард МакКлинток, 
                профессор латыни из колледжа Hampden-Sydney, штат Вирджиния, 
                взял одно из самых странных слов в Lorem Ipsum, "consectetur"и занялся 
                его поисками в классической латинской литературе.
            </p>
         </div>
         <button>Программа тура</button>
      </div>
    </div>
  )
}

export default TourProgram
