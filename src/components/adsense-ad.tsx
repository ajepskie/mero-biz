import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, never>>;
  }
}

type AdSenseAdProps = {
  type: "square" | "in-feed";
};

export function AdSenseAd({ type }: AdSenseAdProps) {
  const initialized = useRef(false);
  const isSquare = type === "square";

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
  }, []);

  return (
    <aside
      aria-label="Advertisement"
      className={isSquare ? "mx-auto w-full max-w-[336px]" : "w-full"}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-1594764610843061"
        data-ad-slot={isSquare ? "8263791257" : "3554390051"}
        data-ad-format={isSquare ? "auto" : "fluid"}
        data-ad-layout-key={isSquare ? undefined : "-72+ee+29-24-31"}
        data-full-width-responsive={isSquare ? "true" : undefined}
      />
    </aside>
  );
}
