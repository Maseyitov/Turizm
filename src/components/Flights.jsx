import styles from "./Flights.module.scss";


const Flights = () => {
  return (
    <div className={styles.GlobalContainer}>
      <div className={styles.Container01}>
         <div className={styles.Container001}>
            <input type="text" />
            <p>выберите из списка</p>
         </div>
         <div className={styles.Container001}>
            <input type="text" />
            <p>укажите диапазон</p>
         </div>
         <div className={styles.Container001}>
            <input type="text" />
            <p>минимум 4 человека</p>
         </div>
         <div>
         <button>Найти программу</button>
         </div>
      </div>
    </div>
  )
}

export default Flights
