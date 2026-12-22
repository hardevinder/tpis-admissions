import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow justify-center">Page not found</p>
      <h1 className="mt-4 text-4xl sm:text-5xl">This page has taken a different path</h1>
      <p className="mt-4 max-w-md text-muted">The page you were looking for doesn&apos;t exist. Let&apos;s get you back on track.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-navy">
          Go to homepage
        </Link>
        <Link href="/enquiry" className="btn-primary">
          Admission enquiry
        </Link>
      </div>
    </section>
  );
}
