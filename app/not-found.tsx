import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">404</p>
      <h1 className="mt-3 text-5xl font-semibold sm:text-7xl">Page not found</h1>
      <p className="mt-4 text-muted">This page doesn&apos;t exist or has moved.</p>
      <div className="mt-8">
        <Button href="/">Back home</Button>
      </div>
    </section>
  );
}
