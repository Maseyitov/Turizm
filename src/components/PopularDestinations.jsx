import styles from "./PopularDestinations.module.scss";


const PopularDestinations = () => {
  return (
    <>
    <div className={styles.ContainerText}>
      <p>по версии отдыхающих</p>
      <h2>Популярные направления</h2>
    </div>
    <div className={styles.ContainerImg}>
      <div className={styles.Container}>
        <p>⭐4.9</p>
         <div className={styles.ContainerSena}>
            <div className={styles.ContainerTextt}>
                <h2>Озеро возле гор</h2>
                <p>романтическое приключение</p>
            </div>
            <p>480 $</p>
         </div>
        <img src="/imgess/Foto1.png" alt="" />
      </div>
      <div className={styles.Container}>
        <p>⭐4.5</p>
        <div className={styles.ContainerSena}>
            <div className={styles.ContainerTextt}>
                <h2>Ночь в горах</h2>
                <p>в компании друзей</p>
            </div>
            <p>500 $</p>
         </div>
        <img src="/imgess/Foto2.png" alt="" />
      </div>
      <div className={styles.Container}>
        <p>⭐5.0</p>
         <div className={styles.ContainerSena}>
            <div className={styles.ContainerTextt}>
                <h2>Йога в горах</h2>
                <p>для тех, кто забоится о себе</p>
            </div>
            <p>230 $</p>
         </div>
        <img src="/imgess/Foto3.png" alt="" />
      </div>
    </div>
    <button className={styles.ContainerButton}>
        Рейтинг направлений
    </button>
    </>
  )
}

export default PopularDestinations
