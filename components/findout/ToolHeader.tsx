import Link from "next/link";

/** Compact start of every tool: where you are, what it does, then straight to work. */
export default function ToolHeader({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <div className="container-x pt-10 md:pt-14">
      <nav aria-label="Breadcrumb" data-noprint className="text-[15px] text-muted">
        <Link href="/find-out" className="inline-flex min-h-11 items-center underline decoration-ink/25 underline-offset-4 hover:text-ink">Find Out</Link>
        <span aria-hidden className="mx-2">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <div className="mt-2 grid grid-cols-1 items-end gap-x-10 gap-y-4 lg:grid-cols-12">
        <h1 className="text-[2.6rem] font-bold leading-none sm:text-6xl lg:col-span-7">{title}</h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted lg:col-span-5">{intro}</p>
      </div>
      {children}
    </div>
  );
}
