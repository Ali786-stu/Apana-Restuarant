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
      let finalScript = mainScript;
      
      finalScript = finalScript.replace(
        "if(window.__ar_menu_init)return;",
        ""
      );

      new Function(finalScript)();
    } catch (err) {
      console.error("Menu script failed:", err);
    }
    setTimeout(() => {
      document.getElementById("preloader")?.classList.add("hidden");
    }, 900);
  }, []);

  let finalBody = bodyMarkup;
  finalBody = finalBody.replace(/\/__l5e\/assets-v1\/[a-f0-9-]+\/ar-logo\.jpeg/g, '/logo.jpeg');
  
  finalBody = finalBody.replace(
    '<header class="pt-32 pb-10 px-4 md:px-10 text-center relative">',
    '<header class="pt-40 pb-20 px-4 md:px-10 text-center relative bg-cover bg-center bg-fixed" style="background-image: linear-gradient(180deg, rgba(5,5,5,0.7) 0%, rgba(5,5,5,0.85) 50%, #050505 100%), url(\'/menu_hero_spread.png\');">'
  );

  // Fix Search Icon
  finalBody = finalBody.replace(
    '<i data-lucide="search" class="w-5 h-5 text-gold-400 absolute left-4 top-1/2 -translate-y-1/2"></i>',
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gold-400 absolute left-4" style="top: 50%; margin-top: -10px;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>'
  );

  // Fix Newsletter Join Button (add shrink-0 py-2)
  finalBody = finalBody.replace(
    '<button class="btn-gold btn-shine px-5 rounded-full text-sm">Join</button>',
    '<button class="btn-gold btn-shine px-6 py-2 shrink-0 rounded-full text-sm font-semibold">Join</button>'
  );

  // Keep only instagram and facebook icons in footer with hardcoded SVGs to prevent lucide failure
  const igSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`;
  const fbSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`;
  
  finalBody = finalBody.replace(
    /<div class="flex gap-3 mt-5">[\s\S]*?<\/div>/,
    `<div class="flex gap-3 mt-5">
        <a href="#" class="w-9 h-9 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-ink-900 hover:-translate-y-1 transition">${igSvg}</a>
        <a href="#" class="w-9 h-9 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-ink-900 hover:-translate-y-1 transition">${fbSvg}</a>
      </div>`
  );

  // Use real WhatsApp icon SVG for the floating action button
  const whatsappSvg = `<svg viewBox="0 0 24 24" width="28" height="28" fill="white"><path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.3.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345z"/><path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.895c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.48-8.451zM12.046 21.77c-1.78 0-3.524-.475-5.05-1.375l-.36-.21-3.75.975.99-3.645-.235-.375c-.99-1.576-1.516-3.391-1.516-5.26 0-5.445 4.455-9.885 9.931-9.885 2.654 0 5.145 1.035 7.02 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.939 9.885z"/></svg>`;
  finalBody = finalBody.replace(
    /<a id="waFab"[\s\S]*?<\/a>/,
    `<a id="waFab" href="https://wa.me/919198579798?text=Hi%2C%20I%27d%20like%20to%20order" target="_blank" class="fab-wa" aria-label="WhatsApp" style="display:flex; align-items:center; justify-content:center;">\n  ${whatsappSvg}\n</a>`
  );

  // Fix heart icon
  finalBody = finalBody.replace(
    '<i data-lucide="heart" class="w-3 h-3 inline text-ruby-500"></i>',
    '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" class="inline text-ruby-500 mx-1"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>'
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: inlineStyle }} />
      <div dangerouslySetInnerHTML={{ __html: finalBody }} />
    </>
  );
}