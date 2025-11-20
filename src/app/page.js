import Image from "next/image";
import styles from "./page.module.css";
import { Title } from "../../shared/ui/ui";
import { Card } from "../../widget/card";
import { Header } from "../../widget/header";
import { Songlist } from "../../widget/songList";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Header />
        <Songlist />
        <Header />
      </main>
    </div>
  );
}
