import Link from "next/link";

/** Знак BuildToLaunch: правая часть сердца всегда на месте, левая «дорисовывается» при наведении. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg className={`logo-mark ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path className="lobe" d="M20 7.00276C15.8823 2.99908 9.20606 2.99908 5.08831 7.00276C0.970563 11.0064 0.970563 17.4977 5.08831 21.5014L20 7.00276Z" />
      <path className="body" fillRule="evenodd" clipRule="evenodd" d="M34.9117 21.5014C39.0294 17.4977 39.0294 11.0064 34.9117 7.00276C30.7939 2.99908 24.1177 2.99908 20 7.00276L5.08831 21.5014L20 36L34.9117 21.5014Z" />
    </svg>
  );
}

export function Logo({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} aria-label={label} className="logo-link flex items-center gap-2.5 rounded-lg" dir="ltr">
      <LogoMark />
      <span className="text-[16px] font-semibold tracking-[-0.02em]">
        BuildToLaunch
      </span>
    </Link>
  );
}
