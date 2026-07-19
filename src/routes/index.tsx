import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { twConfig, inlineStyle, bodyMarkup, mainScript } from "@/lib/apana-html";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AR Restaurant — Royal Biryani, North Indian & Chinese in Kushinagar" },
      {
        name: "description",
        content:
          "AR Restaurant, Kushinagar — Royal biryani, authentic North Indian and sizzling Chinese. Good Food · Good Mood. Order on WhatsApp +91 77859 80243.",
      },
      { property: "og:title", content: "AR Restaurant — Royal Biryani, North Indian & Chinese in Kushinagar" },
      { property: "og:description", content: "AR Restaurant, Kushinagar — Royal biryani, authentic North Indian and sizzling Chinese. Good Food · Good Mood. Order on WhatsApp +91 77859 80243." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      // Tailwind config MUST be set before the CDN evaluates it.
      { children: twConfig },
      { src: "https://cdn.tailwindcss.com" },
    ],
  }),
  component: ApanaPage,
});

function ApanaPage() {
  useEffect(() => {
    // Execute the site's imperative JS (menu render, IO, carousel, etc.)
    // after the markup mounts. Wrapped in a function to isolate scope.
    try {
      new Function(mainScript)();
    } catch (err) {
      console.error("Apana site script failed:", err);
    }
    // The site's script hides the preloader on window 'load', which may have
    // already fired inside the SPA. Ensure it hides regardless.
    setTimeout(() => {
      document.getElementById("preloader")?.classList.add("hidden");
    }, 400);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: inlineStyle }} />
      <div dangerouslySetInnerHTML={{ __html: bodyMarkup }} />
    </>
  );
}