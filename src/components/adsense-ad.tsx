import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, never>>;
  }
}

type AdSenseAdProps = {
  type: "square" | "in-feed" | "in-article";
};

export function AdSenseAd({ type }: AdSenseAdProps) {
  const initialized = useRef(false);
  const isSquare = type === "square";
  const isInArticle = type === "in-article";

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
        style={{ display: "block", textAlign: isInArticle ? "center" : undefined }}
        data-ad-client="ca-pub-1594764610843061"
        data-ad-slot={isSquare ? "8263791257" : isInArticle ? "4963674646" : "3554390051"}
        data-ad-format={isSquare ? "auto" : "fluid"}
        data-ad-layout={isInArticle ? "in-article" : undefined}
        data-ad-layout-key={type === "in-feed" ? "-72+ee+29-24-31" : undefined}
        data-full-width-responsive={isSquare ? "true" : undefined}
      />
    </aside>
  );
}
