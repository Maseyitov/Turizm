import Flights from "../components/Flights";
import styles from "./Header.module.scss";

const Header = () => {
  return (
    <>
    <header className={styles.GlobalContaynerHeader}>
      <div>
        <img src="/imgess/Group19.png" alt="Логотип" />
      </div>
      <div className={styles.ContainerInformation}>
        <div className={styles.containerZ1}>
          <p>Главная</p>
          <p>Про гида</p>
          <p>Программа тура</p>
          <p>Стоимость</p>
          <p>Блог</p>
          <p>Контакты</p>
        </div>
          <button className={styles.ButtonConsultation}>Консультация</button>
      </div>
    </header>
    <div className={styles.ContainerText}>
      <h1> НАСЛАДИСЬ ПРОГУЛКОЙ В ГОРАХ 
        С КОМАНДОЙ ЕДИНОМЫШЛЕННИКОВ</h1>
    </div>
    <Flights/>
    <img className={styles.ImgFond} src="/imgess/Rectangle1.png" alt="" />

    </>
  );
};

export default Header;
