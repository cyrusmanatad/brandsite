import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="pt-[clamp(48px,8vw,104px)] pb-[var(--section)]">
      <h1 className="mb-6 max-w-[16ch]">This page isn’t here.</h1>
      <p className="mb-8 max-w-[34em] text-[1.1875rem]">
        The link may be old, or the page may have moved. You can head back to
        the homepage or see what I’ve built.
      </p>
      <div className="flex flex-wrap gap-4">
        <ButtonLink href="/">Back to the homepage</ButtonLink>
        <ButtonLink href="/work" variant="outline">
          See my work
        </ButtonLink>
      </div>
    </Container>
  );
}
