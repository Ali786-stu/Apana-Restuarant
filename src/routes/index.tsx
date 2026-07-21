import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { inlineStyle, bodyMarkup, mainScript } from "@/lib/apana-html";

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
  }),
  component: ApanaPage,
});

function ApanaPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Add handleReservation to global scope for the injected form
    (window as any).handleReservation = function(e: any) {
      e.preventDefault();
      const f = new FormData(e.target);
      const n = f.get('name'), p = f.get('phone'), g = f.get('guests'), d = f.get('date'), t = f.get('time'), r = f.get('requests');
      const txt = `Hi! I'd like to reserve a table.\n\n*Name:* ${n}\n*Phone:* ${p}\n*Guests:* ${g}\n*Date:* ${d}\n*Time:* ${t}\n*Requests:* ${r || 'None'}\n\nPlease confirm my booking!`;
      window.open('https://wa.me/917785980243?text='+encodeURIComponent(txt), '_blank');
    };

    setTimeout(() => {
      try {
        let finalScript = mainScript;
      
        finalScript = finalScript.replace(
          "if(window.__ar_apana_init)return;",
          ""
        );

        const genMap = `
        const generatedImages = {
          "Chicken Biryani": "/menu/chicken_biryani.png",
          "Mutton Biryani": "/menu/mutton_biryani.png",
          "Chicken Home Style": "/menu/chicken_home_style.png",
          "Mutton Home Style": "/menu/mutton_home_style.png",
          "Hyderabadi Murgh Biryani": "/menu/hyderabadi_murgh_biryani.png",
          "Gosht Dum Biryani": "/menu/gosht_dum_biryani.png",
          "Paneer Biryani": "/menu/paneer_biryani.png",
          "Lucknow Dum Biryani": "/menu/lucknow_dum_biryani.png",
          "Butter Chicken": "/menu/butter_chicken.png",
          "Paneer Butter Masala": "/menu/paneer_butter_masala.png",
          "Mutton Rogan Josh": "/menu/mutton_rogan_josh.png",
          "Dal Makhani": "/menu/dal_makhani.png",
          "Chicken Tikka": "/menu/chicken_tikka.png",
          "Hot & Sour (Veg)": "/menu/hot_sour_soup.png",
          "Hot & Sour (Chicken)": "/menu/hot_sour_soup.png",
          "Green Salad": "/menu/green_salad.png",
          "Virgin Mojito": "/menu/virgin_mojito.png",
          "Jeera Rice": "/menu/jeera_rice.png",
          "Gulab Jamun (2pc)": "/menu/gulab_jamun.png",
          "Garlic Naan": "/menu/garlic_naan.png",
          "Hakka Veg Noodles": "/menu/veg_hakka_noodles.png",
          "Hakka Noodles": "/menu/veg_hakka_noodles.png",
          "Cold Coffee": "/menu/cold_coffee.png",
          "Oreo Shake": "/menu/oreo_shake.png",
          "Paneer Tikka": "/menu/paneer_tikka.png",
          "Malai Broccoli": "/menu/malai_broccoli.png",
          "Peri Peri Fries": "/menu/peri_peri_fries.png",
          "Cream of Broccoli": "/soups/Cream of Broccoli.jpg",
          "Cream of Mushroom (Chicken)": "/soups/Cream of Mushroom (Chicken).jpg",
          "Lemon Coriander (Non-Veg)": "/soups/Lemon Coriander (Non-Veg).jpg",
          "Lemon Coriander (Veg)": "/soups/Lemon Coriander (Veg).jpg",
          "Manchow (Chicken)": "/soups/Manchow (Chicken).jpg",
          "Manchow (Veg)": "/soups/Manchow (Veg).jpg",
          "Sweet Corn (Veg)": "/soups/Sweet Corn (Veg).jpg",
          "Sweet Corn (Chicken)": "/soups/Sweet Corn (checken).jpg",
          "Beetroot Salad": "/salad/Beetroot Salad.jpg",
          "Cucumber Salad": "/salad/Cucumber Salad.jpg",
          "Fruit Salad": "/salad/Fruit Salad.jpg",
          "Russian Salad": "/salad/Russian Salad.jpg",
          "Blue Lagoon": "/Welcome Drinks/Blue Lagoon,.jpg",
          "Cold Drink": "/Welcome Drinks/Cold Drink.jpg",
          "Dream of Love": "/Welcome Drinks/Dream of Love.jpg",
          "Fresh Lime Soda": "/Welcome Drinks/Fresh Lime Soda.jpg",
          "Guava Delight": "/Welcome Drinks/Guava Delight.jpg",
          "Mineral Water": "/Welcome Drinks/Mineral Water.jpg",
          "Mintash Tangy": "/Welcome Drinks/Mintash Tangy,.jpg",
          "Virgin Pina Colada": "/Welcome Drinks/Virgin Pina Colada.jpg",
          "Coffee": "/Hot Drinks & Shakes/Coffee.jpg",
          "Tea": "/Hot Drinks & Shakes/Tea.jpg",
          "KitKat Shake": "/Hot Drinks & Shakes/KitKat Shake.jpg",
          "Chocolate Shake": "/Hot Drinks & Shakes/Chocolate Shake.jpg",
          "Banana / Mango Shake": "/Hot Drinks & Shakes/mango Shake.jpg",
          "Strawberry Shake": "/Hot Drinks & Shakes/Strawberry Shake.jpg",
          "Buttermilk": "/Hot Drinks & Shakes/Buttermilk.jpg",
          "Lassi": "/Hot Drinks & Shakes/Lassi.jpg",
          "Steam Rice": "/Rice/Steam Rice,.jpg",
          "Veg Pulao": "/Rice/Veg Pulao.jpg",
          "Matar Pulao": "/Rice/Matar Pulao.jpg",
          "Egg Biryani": "/Biryani/Egg Biryani.jpg?v=2",
          "Hyderabadi Veg Biryani": "/Biryani/Hyderabadi Veg Biryani.jpg?v=2",
          "Veg Biryani": "/Biryani/Veg Biryani.jpg?v=2",
          "Gajar Ka Halwa": "/Gajar Ka Halwa/Gajjar Ka Halwa.jpg",
          "Amritsari Yellow Dal Tadka": "/Dal/Amritsari Yellow Dal Tadka.jpg",
          "Dal Fry": "/Dal/Dal Fry.jpg",
          "Lahsuni Dal": "/Dal/Lahsuni Dal.jpg",
          "Palak Dal": "/Dal/Palak Dal.jpg",
          "Plain Dal": "/Dal/Plain Dal,.jpg",
          "Aloo Paratha": "/Roti Bread/Aloo Paratha.jpg",
          "Butter Naan": "/Roti Bread/Butter Naan.jpg",
          "Butter Roti": "/Roti Bread/Butter Roti.jpg",
          "Lachha Paratha": "/Roti Bread/Lachha Paratha.jpg",
          "Masala Kulcha": "/Roti Bread/Masala Kulcha.jpg",
          "Missi Roti": "/Roti Bread/Missi Roti.jpg",
          "Paneer Kulcha": "/Roti Bread/Paneer Kulcha.jpg",
          "Paneer Paratha": "/Roti Bread/Paneer Paratha.jpg",
          "Plain Naan": "/Roti Bread/Plain Naan.jpg",
          "Tandoori Roti": "/Roti Bread/Tandoori Roti.jpg",
          "Chicken Changezi": "/Main Course Non-Veg/Chicken Changezi.jpg?v=1",
          "Chicken Do Pyaza": "/Main Course Non-Veg/Chicken Do Pyaza.jpg?v=1",
          "Chicken Handi": "/Main Course Non-Veg/Chicken Handi.jpg?v=1",
          "Chicken Hara Masala": "/Main Course Non-Veg/Chicken Hara Masala.jpg?v=1",
          "Chicken Jahangiri": "/Main Course Non-Veg/Chicken Jahangiri.jpg?v=1",
          "Chicken Khurchan": "/Main Course Non-Veg/Chicken Khurchan.jpg?v=1",
          "Chicken Korma": "/Main Course Non-Veg/Chicken Korma.jpg?v=1",
          "Chicken Rara": "/Main Course Non-Veg/Chicken Rara.jpg?v=1",
          "Chicken Saagwala": "/Main Course Non-Veg/Chicken Saagwala.jpg?v=1",
          "Chicken Saoji": "/Main Course Non-Veg/Chicken Saoji.jpg?v=1",
          "Chicken Tariwala": "/Main Course Non-Veg/Chicken Tariwala.jpg?v=1",
          "Chicken Tikka Masala": "/Main Course Non-Veg/Chicken Tikka Masala.jpg?v=1",
          "Creamy Kashmiri Chicken": "/Main Course Non-Veg/Creamy Kashmiri Chicken.jpg?v=1",
          "Dhaniya Chicken": "/Main Course Non-Veg/Dhaniya Chicken.jpg?v=1",
          "Kadhai Chicken": "/Main Course Non-Veg/Kadhai Chicken.jpg?v=1",
          "Murgh Mussalam": "/Main Course Non-Veg/Murgh Mussalam.jpg?v=1",
          "Mutton Dubia Gosht": "/Main Course Non-Veg/Mutton Dubia Gosht.jpg?v=1",
          "Mutton Handi": "/Main Course Non-Veg/Mutton Handi.jpg?v=1",
          "Mutton Keema": "/Main Course Non-Veg/Mutton Keema.jpg?v=1",
          "Rahra Gosht": "/Main Course Non-Veg/Rahra Gosht.jpg?v=1",
          "Palak Paneer": "/Main Course Veg/Palak Paneer.png",
          "Corn Palak": "/Main Course Veg/Corn Palak.png",
          "Paneer Lababdar": "/Main Course Veg/Paneer Lababdar.png",
          "Mushroom Do Pyaza": "/Main Course Veg/Mushroom Do Pyaza.png",
          "Paneer Do Pyaza": "/Main Course Veg/Paneer Do Pyaza.png",
          "Paneer Pasanda": "/Main Course Veg/Paneer Pasanda.png",
          "Methi Jeera Aloo": "/Main Course Veg/Methi Jeera Aloo.png",
          "Malai Kofta": "/Main Course Veg/Malai Kofta.png",
          "Kadhai Paneer": "/Main Course Veg/Kadhai Paneer.png",
          "Paneer Khurchan": "/Main Course Veg/Paneer Khurchan.png",
          "Navratan Korma": "/Main Course Veg/Navratan Korma.png",
          "Mix Veg": "/Main Course Veg/Mix Veg.png",
          "Rajma Masala": "/Main Course Veg/Rajma Masala.jpg?v=1",
          "Pindi Chole": "/Main Course Veg/Pindi Chole.jpg?v=1",
          "Shahi Paneer": "/Main Course Veg/Shahi Paneer.jpg?v=1",
          "Mushroom Matar Malai": "/Main Course Veg/Mushroom Matar Malai.jpg?v=1",
          "Afghani Paneer": "/Appetizers Veg/Afghani Paneer.jpg",
          "Dahi Ke Kebab": "/Appetizers Veg/Dahi Ke Kebab.jpg",
          "Firangi Paneer": "/Appetizers Veg/Firangi Paneer.jpg",
          "Kandhari Paneer": "/Appetizers Veg/Kandhari Paneer.jpg",
          "Mushroom Duplex": "/Appetizers Veg/Mushroom Duplex.jpg",
          "Pahadi Paneer Tikka": "/Appetizers Veg/Pahadi Paneer Tikka.jpg",
          "Paneer Kali Mirch": "/Appetizers Veg/Paneer Kali Mirch.jpg",
          "Paneer Peshawari": "/Appetizers Veg/Paneer Peshawari.jpg",
          "Special Veg Platter": "/Appetizers Veg/Special Veg Platter.jpg",
          "Veg Seekh Kebab": "/Appetizers Veg/Veg Seekh Kebab.jpg",
          "Firangi Murgh Tikka": "/Appetizers Non-Veg/Firangi Murgh Tikka.png",
          "Galauti Kebab": "/Appetizers Non-Veg/Galauti Kebab.png",
          "Mutton Seekh Kebab": "/Appetizers Non-Veg/Mutton Seekh Kebab.png",
          "Chicken Seekh Kebab": "/Appetizers Non-Veg/Chicken Seekh Kebab.png",
          "Chicken Tikka": "/menu/chicken_tikka.png",
          "Kali Mirch Chicken Tikka": "/Appetizers Non-Veg/Kali Mirch Chicken Tikka.png",
          "Pahadi Chicken Tikka": "/Appetizers Non-Veg/Pahadi Chicken Tikka.png",
          "Tangdi": "/Appetizers Non-Veg/Tangdi.png",
          "Chicken Peshawari": "/Appetizers Non-Veg/Chicken Peshawari.png",
          "Kandhari Chicken": "/Appetizers Non-Veg/Kandhari Chicken.png",
          "Afghani Chicken": "/Appetizers Non-Veg/Afghani Chicken.png",
          "Kalami Kebab": "/Appetizers Non-Veg/Kalami Kebab.png",
          "Bharwan Tangdi": "/Appetizers Non-Veg/Bharwan Tangdi.png",
          "Chicken Tunde Kebab": "/Appetizers Non-Veg/Chicken Tunde Kebab.png",
          "Veg Pakoda": "/Snacks/Veg Pakoda.jpg?v=1",
          "Cheese Pakoda": "/Snacks/Cheese Pakora.jpg?v=1",
          "Peri Peri Fries": "/Snacks/Peri Peri Fries.png",
          "Chicken Roll": "/Snacks/Chicken Roll.jpg?v=1",
          "Cheese Satay Stick": "/Snacks/Cheese Satay Stick.jpg?v=1",
          "Cheese Corn Balls": "/Snacks/Cheese Corn Balls.jpg?v=1",
          "Veg Noodles": "/Chinese Noodles & Rice/Veg Noodles.jpg?v=1",
          "Non-Veg Noodles": "/Chinese Noodles & Rice/Non-Veg Noodles.jpg?v=1",
          "Schezwan Veg Noodles": "/Chinese Noodles & Rice/Schezwan Veg Noodles.jpg?v=1",
          "Schezwan Non-Veg Noodles": "/Chinese Noodles & Rice/Schezwan Non-Veg Noodles.jpg?v=1",
          "Hakka Non-Veg Noodles": "/Chinese Noodles & Rice/Hakka Non-Veg Noodles.jpg?v=1",
          "Chicken Fried Rice": "/Chinese Noodles & Rice/Chicken Fried Rice.jpg?v=1",
          "Veg Fried Rice": "/Chinese Noodles & Rice/Veg Fried Rice.jpg?v=1",
          "Egg Fried Rice": "/Chinese Noodles & Rice/Egg Fried Rice.jpg?v=1",
          "Schezwan Fried Rice": "/Chinese Noodles & Rice/Schezwan Fried Rice.jpg?v=1",
          "Veg Burger": "/Burgers/Veg Burger.jpg?v=1",
          "Peri Peri Burger": "/Burgers/Peri Peri Burger.jpg?v=1",
          "Chicken Burger": "/Burgers/Chicken Burger.jpg?v=1",
          "Corn Salt & Pepper": "/Chinese Ka Chaska/Corn Salt & Pepper.jpg?v=1",
          "Veg Manchurian": "/Chinese Ka Chaska/Veg Manchurian.jpg?v=1",
          "Honey Chilli Potato": "/Chinese Ka Chaska/Honey Chilli Potato.jpg?v=1",
          "Mushroom Chilli": "/Chinese Ka Chaska/Mushroom Chilli.jpg?v=1",
          "Paneer Chilli": "/Chinese Ka Chaska/Paneer Chilli.jpg?v=1",
          "Chicken Chilli": "/Chinese Ka Chaska/Chicken Chilli.jpg?v=1",
          "Chicken Kebab Roll": "/Chinese Ka Chaska/Chicken Kebab Roll.jpg?v=1",
          "Chicken 65": "/Chinese Ka Chaska/Chicken 65.jpg?v=1",
          "Lemon Chicken": "/Chinese Ka Chaska/Lemon Chicken.jpg?v=1",
          "Garlic Chicken": "/Chinese Ka Chaska/Garlic Chicken.jpg?v=1",
          "Crispy Honey Chicken": "/Chinese Ka Chaska/Crispy Honey Chicken.jpg?v=1",
          "Chocochip": "/Ice Cream/Chocochip.jpg?v=1",
          "Vanilla": "/Ice Cream/Vanilla.jpg?v=1",
          "Butterscotch": "/Ice Cream/Butterscotch ice cream.jpg?v=1",
          "Mango": "/Ice Cream/Mango.jpg?v=1",
          "Boondi Raita": "/Accompaniments/Boondi Raita.jpg?v=1",
          "Pineapple Raita": "/Accompaniments/Pineapple Raita.jpg?v=1",
          "Burani Raita": "/Accompaniments/Burani Raita.jpg?v=1",
          "Cucumber Raita": "/Accompaniments/Cucumber Raita.jpg?v=1",
          "Masala Papad (2pc)": "/Accompaniments/Masala Papad.jpg?v=1",
          "Alfredo": "/Pasta/Alfredo.jpg?v=1",
          "Arrabbiata": "/Pasta/Arrabbiata.jpg?v=1",
          "Pink Pasta": "/Pasta/Pink Pasta.jpg?v=1",
        };
        `;
        
        finalScript = finalScript.replace(
          "const cats = Object.keys(FEATURED);",
          genMap + `
          Object.values(FEATURED).forEach(items => items.forEach(item => {
            if (generatedImages[item[0]]) {
              item[3] = generatedImages[item[0]];
            } else if (item[3].startsWith('/menu/')) {
              item[3] = 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=800&q=80';
            }
          }));
          const cats = Object.keys(FEATURED);`
        );
        
        new Function(finalScript)();
      } catch (err) {
        console.error("Apana site script failed:", err);
      }
    }, 50);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-[#050505]"></div>;
  }

  // Inject Book Table Section
  let finalBody = bodyMarkup;
  const bookTableHTML = `
<!-- BOOK TABLE -->
<section id="book-table" class="py-24 px-4 md:px-10 bg-ink-900 border-t border-gold-500/10">
  <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
    <!-- Image Side -->
    <div class="reveal relative">
      <img src="/menu/hyderabadi_murgh_biryani.png" alt="Restaurant Interior" class="rounded-2xl w-full h-[500px] object-cover ring-1 ring-gold-500/25" />
      <div class="absolute -bottom-6 -left-6 bg-ink-800 border border-gold-500/30 rounded-2xl p-5 shadow-2xl hidden md:block">
        <div class="text-xl font-display gold-text mb-1">Open Daily</div>
        <div class="text-xs uppercase tracking-[.15em] text-white/60">11 AM - 11 PM</div>
      </div>
    </div>
    
    <!-- Form Side -->
    <div class="reveal delay-1">
      <div class="eyebrow mb-3">Reservation</div>
      <h2 class="section-title text-4xl md:text-5xl mb-8">Book Your <span class="gold-text">Table</span></h2>
      <form id="reservationForm" onsubmit="window.handleReservation(event)" class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <input type="text" name="name" required placeholder="Your Name" pattern="[a-zA-Z\\s]+" title="Only letters and spaces are allowed" oninput="this.value = this.value.replace(/[^a-zA-Z\\s]/g, '')" class="w-full bg-white/5 border border-gold-500/30 text-white rounded-xl px-4 py-3 outline-none focus:border-gold-400 transition md:col-span-2" />
        
        <input type="tel" name="phone" required placeholder="Phone Number" pattern="\\d{10}" maxlength="10" minlength="10" title="Please enter exactly 10 digits" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10)" class="w-full bg-white/5 border border-gold-500/30 text-white rounded-xl px-4 py-3 outline-none focus:border-gold-400 transition" />
        <select name="guests" required class="w-full bg-white/5 border border-gold-500/30 text-white rounded-xl px-4 py-3 outline-none focus:border-gold-400 transition [&>option]:bg-ink-900">
          <option value="" disabled selected>Guests</option>
          <option value="1-2">1-2 Guests</option>
          <option value="3-4">3-4 Guests</option>
          <option value="5-8">5-8 Guests</option>
          <option value="9+">9+ Guests</option>
        </select>
        
        <input type="date" name="date" required class="w-full bg-white/5 border border-gold-500/30 text-white rounded-xl px-4 py-3 outline-none focus:border-gold-400 transition" style="color-scheme: dark;" />
        <input type="time" name="time" required class="w-full bg-white/5 border border-gold-500/30 text-white rounded-xl px-4 py-3 outline-none focus:border-gold-400 transition" style="color-scheme: dark;" />
        
        <textarea name="requests" placeholder="Special Requests (Optional)" rows="2" class="w-full bg-white/5 border border-gold-500/30 text-white rounded-xl px-4 py-3 outline-none focus:border-gold-400 transition md:col-span-2"></textarea>
        
        <button type="submit" class="btn-gold btn-shine md:col-span-2 rounded-xl py-3.5 font-display text-lg tracking-wider mt-2">Confirm Booking</button>
      </form>
    </div>
  </div>
</section>
`;
  
  finalBody = finalBody.replace('<!-- CONTACT -->', bookTableHTML + '\n<!-- CONTACT -->');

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
  const whatsappSvg = `<svg viewBox="0 0 24 24" width="28" height="28" fill="white"><path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.3.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345z"/><path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.895c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.48-8.451zM12.046 21.77c-1.78 0-3.524-.475-5.05-1.375l-.36-.21-3.75.975.99-3.645-.235-.375c-.99-1.576-1.516-3.391-1.516-5.26 0-5.445 4.455-9.885 9.931-9.885 2.654 0 5.145 1.035 7.02 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.939 9.885z"/></svg>`;
  finalBody = finalBody.replace(
    /<a id="waFab"[\s\S]*?<\/a>/,
    `<a id="waFab" href="https://wa.me/917785980243?text=Hi%2C%20I%27d%20like%20to%20order" target="_blank" class="fab-wa" aria-label="WhatsApp" style="display:flex; align-items:center; justify-content:center;">\n  ${whatsappSvg}\n</a>`
  );

  // Fix all broken logo paths
  finalBody = finalBody.replace(/\/__l5e\/assets-v1\/350d86f7-4d49-4c0b-9e8c-8776125eed1e\/ar-logo\.jpeg/g, '/logo.jpeg');

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: inlineStyle }} />
      <div dangerouslySetInnerHTML={{ __html: finalBody }} />
    </div>
  );
}