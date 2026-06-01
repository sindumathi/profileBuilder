import styles from "./header.module.css";
function Header() {
  return (
    <div className={styles.headerContainer}>
      <img src="/images/leaves.jpg" alt="leaves" />
      <div className={styles.headerContainerText}>Hotel Profiles</div>
    </div>
  );
}

export default Header;
