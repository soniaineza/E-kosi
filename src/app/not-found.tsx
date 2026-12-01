import Link from "next/link";
import { Cat } from "@/components/brand";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-mist px-6 text-center">
      <Cat mood="surprised" size={150} />
      <h1 className="mt-6 font-display text-[28px] text-navy">Page not found</h1>
      <p className="mt-2 text-[14px] text-ink-muted">This page took a wrong turn somewhere in the hills.</p>
      <Link href="/" className="btn btn-yellow mt-6">
        Back to home
      </Link>
    </div>
  );
}
