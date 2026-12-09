const REEL_URL = "https://www.instagram.com/reel/DcgU1gRyi_z/";

/** Play control on the product-reel card. Opens that Instagram reel. */
export default function ReelPlayButton({ className, style, children }) {
  return (
    <a href={REEL_URL} className={className} style={style} aria-label="Watch on Instagram">
      {children}
    </a>
  );
}
