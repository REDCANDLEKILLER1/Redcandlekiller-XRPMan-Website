import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[50vh] flex-col items-center justify-center gap-4 py-20 text-center">
      <p className="hud-label">404</p>
      <h1 className="text-2xl font-bold text-xr-text">
        This route does not exist on the ledger.
      </h1>
      <p className="max-w-md text-sm text-xr-mist">
        The page you were looking for could not be found.
      </p>
      <Link href="/" className="btn-primary">
        Back to home
      </Link>
    </div>
  );
}
