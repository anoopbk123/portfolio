import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <main className="py-20">
      <Container className="space-y-6">
        <div className="h-6 w-40 animate-pulse rounded-md bg-surface" />
        <div className="h-12 w-3/4 animate-pulse rounded-lg bg-surface" />
        <div className="h-24 w-full max-w-2xl animate-pulse rounded-lg bg-surface" />
      </Container>
    </main>
  );
}
