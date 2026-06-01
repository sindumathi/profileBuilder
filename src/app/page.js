import ProfileCard from "./ProfileCard";
import Header from "./Header";
import styles from "./page.module.css";

export default function Home() {
  const data = [
    {
      title: "Le Meridian",
      imgSrc: "/images/lemeridian.jpg",
      description:
        "Le Meridian is founded in 1980  and one of the finest hotel at the time. Recently it went into renovation and looking to serve guests. We are serving you for long time and looking forward to serve you again , We are excited for ther reopen. thank ypu for trusting Le Meridian once again!!",
      handle: "@lemeridian11",
    },
    {
      title: "Marriot",
      imgSrc: "/images/marriot.jpg",
      description:
        "We at Marriot, we strive to keep our place clean  and will do anything to make our customers stay pleasent and Happy. We also believe Happy customers return back. We are happy to serve you!We at Marriot, we strive to keep our place clean  and will do anything to make our customers stay pleasent and Happy. We also believe Happy customers return back. We are happy to serve you!",
      handle: "@marriot007",
    },
    {
      title: "Hilton",
      imgSrc: "/images/hilton.jpg",
      description:
        "We offer good accomodation,  we are everywhere, we try to give our bestWe offer good accomodation,  we are everywhere, we try to give our bestWe offer good accomodation,  we are everywhere, we try to give our best",
      handle: "@hilton404",
    },
  ];
  return (
    <div className={styles.outerContainer}>
      <Header />
      <div className={styles.profileContainer}>
        {data.map((hotelInfo, i) => {
          return <ProfileCard details={hotelInfo} key={i} />;
        })}
      </div>
    </div>
  );
}
