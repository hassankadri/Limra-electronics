import Image from "next/image";
import { LoaderCircle, Power, VolumeX, WifiOff } from "lucide-react";
import type { TvFault } from "@/data/tvFaults";
import styles from "./TvService.module.css";

// The generated plate is 1672 × 941. Keep the simulation within the glass,
// independent of the size and camera transform of the whole television.
export default function TvSet({ fault, hero = false }: { fault: TvFault; hero?: boolean }) {
  return (
    <div className={styles.set} aria-hidden="true" data-glass={fault.id}>
      <Image src="/tv/picture.webp" alt="" width={1672} height={941} preload={hero}
        unoptimized draggable={false} />
      <div className={styles.reflection} />
      <div className={styles.screen} key={fault.id} data-symptom={fault.id}>
        {fault.id === "black-screen" && (
          <div className={styles.sound}>
            <div>{[4, 7, 5, 13, 9, 18, 6, 11, 21, 9, 14, 4, 8, 4, 6].map((v, i) =>
              <i key={i} style={{ height: v, animationDelay: `${-.23 * i}s` }} />)}</div>
            Sound only
          </div>
        )}
        {fault.id === "audio" && <VolumeX />}
        {fault.id === "power" && <Power />}
        {fault.id === "smart" && <><LoaderCircle className={styles.loading} /><WifiOff /></>}
      </div>
      <div className={styles.glint} />
    </div>
  );
}
