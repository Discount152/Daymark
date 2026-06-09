import { Container } from "@atlasfront/core/components/layout/container";
import { Button } from "@atlasfront/core/components/ui/button";

export default function NotFound() {
  return (
    <Container size="narrow" className="flex flex-col items-center gap-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        404
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="max-w-md text-muted-foreground">
        The route you requested does not exist. Check the URL or return to the
        homepage.
      </p>
      <Button href="/" variant="primary">
        Back to home
      </Button>
    </Container>
  );
}
