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
  "Veg Hakka Noodles": "/menu/veg_hakka_noodles.png",
  "Hakka Noodles": "/menu/veg_hakka_noodles.png"
};

function processMenuHtml(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let match;
  // menu-html.ts has: \"n\": \"Chicken Biryani\", \"p\": 80, \"v\": \"nv\", \"img\": \"https://images.unsplash...\"
  const regex = /{\\"n\\": \\"([^\\"]+)\\", \\"p\\": \\d+, \\"v\\": \\"[a-z]+\\", \\"img\\": \\"([^\\"]+)\\"}/g;
  
  content = content.replace(regex, (fullMatch, name, imgUrl) => {
    if (generatedImages[name]) {
      return fullMatch.replace(imgUrl, generatedImages[name]);
    }
    return fullMatch;
  });
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${filePath}`);
}

function processApanaHtml(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // apana-html.ts has: [\"Chicken Biryani\", 80, \"nv\", \"https://images.unsplash...\"]
  const regex = /\[\\"([^\\"]+)\\", \\d+, \\"[a-z]+\\", \\"([^\\"]+)\\"\]/g;
  
  content = content.replace(regex, (fullMatch, name, imgUrl) => {
    if (generatedImages[name]) {
      return fullMatch.replace(imgUrl, generatedImages[name]);
    }
    return fullMatch;
  });
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${filePath}`);
}

processMenuHtml('src/lib/menu-html.ts');
processApanaHtml('src/lib/apana-html.ts');
