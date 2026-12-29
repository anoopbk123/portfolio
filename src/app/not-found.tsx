import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center py-20">
      <Container className="max-w-xl text-center">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
          404 // Route Not Found
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-primary">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-secondary">
          The page or case study you requested does not exist or has been moved.
        </p>
        <div className="mt-8">
          <Link href="/" className={buttonClasses("primary", "md")}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
        </div>
      </Container>
    </main>
  );
}
