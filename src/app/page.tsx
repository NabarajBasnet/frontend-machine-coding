import Link from "next/link";
import { components } from "@/config/components";

export default function Home() {
  return (
    <div className="mx-auto max-w-full px-4 py-10 sm:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">
        Frontend Machine Coding
      </h1>
      <p className="mt-2 text-zinc-400">
        Components built from scratch. Pick one from the sidebar or below.
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {components.map(({ name, href, description, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex h-full flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-colors hover:border-zinc-700 hover:bg-zinc-800/60 focus-visible:outline-2 focus-visible:outline-indigo-500"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                <Icon />
              </span>
              <span className="font-medium">{name}</span>
              <span className="text-sm text-zinc-400">{description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
