import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import Reveal from "../components/common/Reveal";

function NotFound() {
  return (
    <section className="bg-slate-50 py-24 sm:py-32">
      <Container>
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            404 · Page not found
          </p>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            This page isn’t here
          </h1>
          <p className="mt-5 leading-relaxed text-slate-600">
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
