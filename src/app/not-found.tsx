import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center grain">
      <p className="eyebrow mb-4">404</p>
      <h1 className="font-display text-4xl tracking-tight text-foreground sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you are looking for is not available. Return home to continue
        exploring the foundation.
      </p>
      <div className="mt-8">
        <Button href="/">Back to home</Button>
      </div>
      <p className="mt-6 text-sm text-muted-soft">
        Or{" "}
        <Link href="/#contact" className="font-medium text-accent hover:underline">
          contact us
        </Link>
        .
      </p>
    </main>
  );
}
