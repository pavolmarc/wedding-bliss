import { createFileRoute } from "@tanstack/react-router";
import thankYouCss from "../thank-you.css?url";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Lora:wght@500&display=swap",
      },
      { rel: "stylesheet", href: thankYouCss },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <main className="thank-you">
      <h1>Ďakujeme!</h1>
    </main>
  );
}
