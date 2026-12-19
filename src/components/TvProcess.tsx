import Image from "next/image";
import styles from "./TvService.module.css";

export default function TvProcess() {
  return (
    <section data-tone="dark" data-ground="#000000" className={styles.process} aria-labelledby="tv-process-heading">
      <Image src="/tv/probe.webp" alt="" unoptimized width={1672} height={941} />
      <div>
        <h2 id="tv-process-heading">Beyond the<br /><span>first minute.</span></h2>
        <p>If the picture cuts out after half an hour, a quick switch-on won’t tell us much. We let the TV warm up and watch for the fault you described.</p>
        <p>We trace the cause and check what can be repaired. After the repair, we repeat the same test to see if the picture holds.</p>
      </div>
    </section>
  );
}
