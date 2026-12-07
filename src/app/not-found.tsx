import Link from "next/link";
import { Button } from "@/components/ui/Button";
export const metadata = { title: "Page not found", robots: { index: false, follow: false } };
export default function NotFound() {
  return (
    <section className="container-x section text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-primary-dark">This page has wandered off</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">The page you are looking for does not exist or is not published yet.</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><Button href="/" variant="primary">Back to home</Button><Button href="/destinations" variant="outline">View destinations</Button></div>
    </section>
  );
}
