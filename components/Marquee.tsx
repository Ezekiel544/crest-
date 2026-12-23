import styles from "./Marquee.module.css";
import MarqueeHeader from "./MarqueeHeader";

const ROW_ONE = [
  "No Hidden Fees",
  "Verified Listings",
  "Direct Connections",
  "Secure Payments",
  "Clear Records",
  "Compliance Checks",
];

const ROW_TWO = [
  "Rent",
  "Buy",
  "Book a shortlet",
  "List your property",
  "Message owners",
  "Lagos and beyond",
  "Pay in the app",
];

function Star() {
  return (
    <svg className={styles.star} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 0c.9 6.6 5.4 11.1 12 12-6.6.9-11.1 5.4-12 12-.9-6.6-5.4-11.1-12-12C6.6 11.1 11.1 6.6 12 0Z" />
    </svg>
  );
}

function Lane({ words, reverse, outline }: { words: string[]; reverse?: boolean; outline?: boolean }) {
  // the list is written out twice so the loop has no visible join
  const group = (key: string, hidden?: boolean) => (
    <div className={styles.group} key={key} aria-hidden={hidden}>
      {words.map((w) => (
        <span className={styles.item} key={w}>
          <span className={outline ? styles.outline : styles.solid}>{w}</span>
          <Star />
        </span>
      ))}
    </div>
  );

  return (
    <div className={styles.lane}>
      <div className={`${styles.run} ${reverse ? styles.reverse : ""}`}>
        {group("a")}
        {group("b", true)}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className={styles.section} aria-label="What Crest stands for">
      <MarqueeHeader />
      <div className={styles.band}>
        <Lane words={ROW_ONE} />
        <Lane words={ROW_TWO} reverse outline />
      </div>
    </section>
  );
}
