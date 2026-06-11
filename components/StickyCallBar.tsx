import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

/** Fixed bottom call-to-action bar, mobile only. */
export default function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t-2 border-verde-950 lg:hidden">
      <a
        href={PHONE_HREF}
        className="bg-verde-900 px-3 py-4 text-center text-sm font-bold uppercase tracking-wide text-cream-50"
      >
        Call {PHONE_DISPLAY}
      </a>
      <Link
        href="/contact"
        className="bg-clay-500 px-3 py-4 text-center text-sm font-bold uppercase tracking-wide text-cream-50"
      >
        Get a Free Quote
      </Link>
    </div>
  );
}
