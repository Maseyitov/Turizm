import styles from "./Impressions.module.scss";


const Impressions = () => {
  return (
    <>
    <div className={styles.ContainerText}>
      <p>фото-отчет</p>
      <h2>Делимся впечатлениями</h2>
    </div>
    <div className={styles.ContainerFoto}>
      <img src="/imgess/Rectangle20.png" alt="" />
      <img className={styles.img2} src="/imgess/Rectangle21.png" alt="" />
      <img className={styles.img3} src="/imgess/Rectangle22.png" alt="" />
      <img className={styles.img4} src="/imgess/Rectangle23.png" alt="" />
      <img className={styles.img5} src="/imgess/Rectangle24.png" alt="" />
      <img className={styles.img6} src="/imgess/Rectangle25.png" alt="" />
    </div>
    <button className={styles.Button}>Наш pinterest</button>
    </>
  )
}

export default Impressions
