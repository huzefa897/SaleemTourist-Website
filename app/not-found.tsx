import Link from "next/link";
import { Icon, icons } from "@/components/Icon";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-brand-cream px-4 py-24 text-center">
      <Icon
        d={icons.building}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-brand-navy/5"
      />
      <div className="relative">
        <p className="font-display text-7xl font-semibold text-brand-navy sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-medium text-brand-navy sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-brand-ink-muted">
          Looks like you took a wrong turn. Let&rsquo;s get you back on the
          road.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  );
}
