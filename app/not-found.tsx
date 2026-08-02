import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
      <p className="font-display text-6xl uppercase tracking-tighter text-ink">404</p>
      <h1 className="mt-4 font-display text-2xl uppercase tracking-tight text-ink">
        Page introuvable
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream-light"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
