import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { twConfig, inlineStyle, bodyMarkup, mainScript } from "@/lib/menu-html";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Full Menu — AR Restaurant | Biryani, North Indian & Chinese" },
      {
        name: "description",
        content:
          "Explore the complete AR Restaurant menu — signature biryanis, tandoori kebabs, North Indian gravies, Chinese wok specialities and desserts. Order on WhatsApp.",
      },
      { property: "og:title", content: "Full Menu — AR Restaurant" },
      { property: "og:description", content: "The complete AR Restaurant menu — royal biryani, kebabs, curries, Chinese and more." },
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
      { children: twConfig },
      { src: "https://cdn.tailwindcss.com" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  useEffect(() => {
    try {
      new Function(mainScript)();
    } catch (err) {
      console.error("Menu script failed:", err);
    }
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