import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-24">
      <div className="glass gradient-border w-full max-w-2xl rounded-[2rem] p-10 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-600">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          This page drifted off the portfolio.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
          The page you tried to open does not exist. Return to the homepage to
          explore the portfolio, projects, and contact details.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}