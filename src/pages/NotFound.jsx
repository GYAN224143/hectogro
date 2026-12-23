import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import Reveal from "../components/common/Reveal";

function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--brand-paper)] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[var(--brand-peach)]/35"
      />
      <Container>
        <Reveal className="mx-auto max-w-xl text-center">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-500">
            <ol className="flex justify-center gap-2">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-[var(--brand-orange)]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Page not found</li>
            </ol>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-teal)]">
            HECTOGRO® · 404
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[var(--brand-deep-teal)] sm:text-5xl">
            This page isn’t here
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            The page may have moved, or the address may be incorrect.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/">Back to home</Button>
          </div>
          <Link
            to="/services"
            className="mt-5 inline-block font-medium text-slate-600 transition-colors hover:text-orange-600"
          >
            Browse our services
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

export default NotFound;
