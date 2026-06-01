import styles from "./profilecard.module.css";
export default function ProfileCard(props) {
  const { details } = props;
  console.log("details", details);
  if (!details) return <div>Data loading failed!!</div>;
  return (
    <div className={styles.cardContainer}>
      <div className={styles.imageContainer}>
        <img src={details.imgSrc} alt={`${details.title} image`} />
      </div>
      <div className={styles.cardHeader}>{details.title} </div>
      <div className={styles.handleText}>{details.handle}</div>
      <hr />
      <div className={styles.descriptionText}>{details.description} </div>
    </div>
  );
}
