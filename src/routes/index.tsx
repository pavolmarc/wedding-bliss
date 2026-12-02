import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <main className="grid min-h-screen place-items-center font-serif">
      <h1 className="text-[2em] font-bold">Ďakujeme</h1>
    </main>
  );
}
