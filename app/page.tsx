const endpoints = [
  { method: "GET", path: "/api/health", description: "Health check" },
  { method: "GET", path: "/api/sample", description: "Sample JSON response" },
  { method: "POST", path: "/api/auth/login", description: "Issue JWT token" },
  { method: "GET", path: "/api/auth/me", description: "Protected route (Bearer token)" },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-zinc-50 to-zinc-100 px-6 py-16 dark:from-zinc-950 dark:to-black">
      <main className="w-full max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-700 dark:text-amber-400">
          <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden />
          AWS Lambda Demo
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Next.js on AWS Lambda
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          This project is a demo of running a Next.js app on AWS Lambda with API
          routes for health checks, sample data, and JWT authentication.
        </p>

        <section className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            API endpoints
          </h2>
          <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
            {endpoints.map((ep) => (
              <li
                key={ep.path}
                className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {ep.method}
                </span>
                <code className="font-mono text-sm text-zinc-900 dark:text-zinc-100">
                  {ep.path}
                </code>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  {ep.description}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-500">
          Run{" "}
          <code className="rounded bg-zinc-200 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">
            npm run dev
          </code>{" "}
          and try the routes above.
        </p>
      </main>
    </div>
  );
}
