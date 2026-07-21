const fs = require('fs');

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
  "Veg Hakka Noodles": "/menu/veg_hakka_noodles.png"
};

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  for (const [name, imgPath] of Object.entries(generatedImages)) {
    // We look for name, then replace the next unsplash URL
    // Handle \"n\": \"Name\"  or  "n": "Name" or ["Name",
    
    // For menu-html.ts
    const regex1 = new RegExp(`(\\\\"n\\\\": \\\\"${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\\\"[\\s\\S]*?\\\\"img\\\\": \\\\")https?:\\/\\/[^\\\\"]+(\\\\")`, 'g');
    content = content.replace(regex1, `$1${imgPath}$2`);
    
    // For apana-html.ts (FEATURED array)
    const regex2 = new RegExp(`(\\[\\\\"${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\\\", \\d+, \\\\"[a-z]+\\\\", \\\\")https?:\\/\\/[^\\\\"]+(\\\\\"\\])`, 'g');
    content = content.replace(regex2, `$1${imgPath}$2`);
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${filePath}`);
}

updateFile('src/lib/menu-html.ts');
updateFile('src/lib/apana-html.ts');
