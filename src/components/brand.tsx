import Link from "next/link";

/** The e-kosi app icon: a play button rising over the hills. Paths exported from Figma. */
export function LogoIcon({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 132 132" fill="none" className={className} aria-hidden>
      <clipPath id="ek-logo-clip">
        <rect width="132" height="132" rx="35.2" />
      </clipPath>
      <g clipPath="url(#ek-logo-clip)">
        <rect width="132" height="132" fill="var(--color-green)" />
        <path d="M0 101.2C22 82.133 44 80.6663 66 96.7997C86.5333 83.5997 108.533 82.8663 132 94.5997V132H0V101.2Z" fill="var(--color-green-dark)" />
        <path d="M0 114.4C26.4 102.666 52.8 102.666 79.2 114.4C98.2667 107.066 115.867 106.333 132 112.2V132H0V114.4Z" fill="#0F4A2D" />
        <path d="M52.8 33L92.4001 57.2L52.8 81.4V33Z" fill="var(--color-yellow)" stroke="var(--color-yellow)" strokeWidth="8.8" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Full logo. "lg" is the landing and sign-up size, "sm" the app header size (both from Figma). */
export function Logo({ href = "/", light = false, size = "lg" }: { href?: string; light?: boolean; size?: "lg" | "sm" }) {
  const sm = size === "sm";
  return (
    <Link href={href} className={`flex shrink-0 items-center ${sm ? "gap-2" : "gap-2.5"}`} aria-label="e-kosi home">
      <LogoIcon size={sm ? 30 : 36} />
      <span className={`font-bold leading-none tracking-[-0.02em] ${sm ? "text-[19px]" : "text-[23px]"} ${light ? "text-white" : "text-green"}`}>
        e-kosi
      </span>
    </Link>
  );
}

export type CatMood = "focused" | "happy" | "thinking" | "sleepy" | "surprised" | "sad";

const EARS = (
  <>
    <path d="M120.72 52.17L128.33 15.22L167.46 43.48Z" fill="#D40046" stroke="#D40046" strokeWidth="6.5" strokeLinejoin="round" />
    <path d="M260.29 52.17L252.68 15.22L213.55 43.48Z" fill="#D40046" stroke="#D40046" strokeWidth="6.5" strokeLinejoin="round" />
    <rect x="112" y="37" width="157" height="156.5" rx="7" fill="#D40046" />
  </>
);

const FACES: Record<CatMood, React.ReactNode> = {
  focused: (
    <>
      <rect x="153.3" y="102.2" width="16.5" height="18" rx="2" fill="#F2F2F2" />
      <rect x="153.3" y="111.1" width="33.3" height="9.1" rx="2" fill="#F2F2F2" />
      <rect x="204.6" y="102.2" width="16.5" height="18" rx="2" fill="#F2F2F2" />
      <rect x="204.6" y="111.1" width="33.3" height="9.1" rx="2" fill="#F2F2F2" />
      <rect x="287.2" y="160.7" width="33" height="32.8" rx="4.3" fill="#D40046" />
    </>
  ),
  happy: (
    <>
      <path d="M155.5 121.7C165.1 107.2 174.7 107.2 184.4 121.7M206.8 121.7C216.4 107.2 226 107.2 235.7 121.7" stroke="#F2F2F2" strokeWidth="8.7" strokeLinecap="round" />
      <path d="M183.8 141.3C191.6 149.3 199.4 149.3 207.2 141.3" stroke="#F2F2F2" strokeWidth="5.2" strokeLinecap="round" />
      <path d="M312.3 100L288.5 105.1C286.1 105.6 284.6 107.9 285.1 110.2L290.1 133.8C290.6 136.2 292.9 137.7 295.3 137.2L319.1 132.1C321.5 131.6 323 129.3 322.5 127L317.4 103.3C316.9 101 314.6 99.5 312.3 100Z" fill="#D40046" />
    </>
  ),
  thinking: (
    <>
      <rect x="153.3" y="102.2" width="33.3" height="9.1" rx="2" fill="#F2F2F2" />
      <rect x="170.1" y="102.2" width="16.5" height="18" rx="2" fill="#F2F2F2" />
      <rect x="204.6" y="102.2" width="33.3" height="9.1" rx="2" fill="#F2F2F2" />
      <rect x="221.4" y="102.2" width="16.5" height="18" rx="2" fill="#F2F2F2" />
      <circle cx="283.8" cy="56.5" r="4.35" fill="#D40046" />
      <circle cx="296.8" cy="50" r="4.35" fill="#D40046" />
      <circle cx="309.9" cy="43.5" r="4.35" fill="#D40046" />
      <path d="M314.2 148.8L290 151.4C287.6 151.6 285.8 153.8 286.1 156.1L288.6 180.1C288.9 182.5 291 184.3 293.4 184L317.6 181.5C320 181.2 321.7 179.1 321.5 176.7L318.9 152.7C318.7 150.3 316.6 148.6 314.2 148.8Z" fill="#D40046" />
    </>
  ),
  sleepy: (
    <>
      <rect x="153.3" y="114.1" width="33.3" height="6.5" rx="3.26" fill="#F2F2F2" />
      <rect x="204.6" y="114.1" width="33.3" height="6.5" rx="3.26" fill="#F2F2F2" />
      <path d="M281.6 52.2H296.8L281.6 67.4H296.8M303.3 28.3H314.2L303.3 39.1H314.2" stroke="#D40046" strokeWidth="3.9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="287.2" y="169.3" width="33" height="24.1" rx="4.3" fill="#D40046" />
    </>
  ),
  surprised: (
    <>
      <rect x="156.6" y="93.5" width="26.1" height="30.4" rx="4.8" fill="#F2F2F2" />
      <rect x="207.9" y="93.5" width="26.1" height="30.4" rx="4.8" fill="#F2F2F2" />
      <rect x="189.9" y="139.1" width="11.3" height="13.9" rx="5.6" fill="#F2F2F2" />
      <path d="M321.2 68.8L298.6 59.7C296.4 58.8 293.8 59.8 292.9 62.1L283.9 84.4C283 86.7 284.1 89.2 286.3 90.1L308.9 99.2C311.1 100.1 313.6 99.1 314.5 96.8L323.6 74.5C324.5 72.2 323.4 69.7 321.2 68.8Z" fill="#D40046" />
    </>
  ),
  sad: (
    <>
      <path d="M184.7 113.3L157.5 106.6C156.1 106.2 154.6 107.1 154.3 108.5L153.3 112.2C153 113.6 153.8 115.1 155.2 115.4L182.5 122.2C183.9 122.5 185.3 121.7 185.6 120.3L186.6 116.5C186.9 115.1 186.1 113.7 184.7 113.3Z" fill="#F2F2F2" />
      <path d="M233.8 106.5L206.6 113.3C205.2 113.6 204.3 115 204.7 116.4L205.6 120.2C205.9 121.6 207.4 122.5 208.8 122.1L236 115.4C237.4 115 238.2 113.6 237.9 112.2L236.9 108.4C236.6 107 235.2 106.2 233.8 106.5Z" fill="#F2F2F2" />
      <path d="M183.8 148.9C191.6 141.7 199.4 141.7 207.2 148.9" stroke="#F2F2F2" strokeWidth="5.2" strokeLinecap="round" />
      <rect x="287.2" y="178.3" width="33" height="19.6" rx="4.3" fill="#D40046" />
    </>
  ),
};

/** The 10 Bitz cat. Never shown while a lesson is playing. */
export function Cat({ mood = "focused", size = 120, className = "" }: { mood?: CatMood; size?: number; className?: string }) {
  return (
    <svg width={size} height={(size * 190) / 225} viewBox="105 10 225 190" fill="none" className={className} role="img" aria-label={`Cat, ${mood}`}>
      {EARS}
      {FACES[mood]}
    </svg>
  );
}
