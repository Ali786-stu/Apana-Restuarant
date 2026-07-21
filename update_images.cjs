const fs = require('fs');
let content = fs.readFileSync('src/lib/apana-html.ts', 'utf-8');

const replacements = {
  'Chicken Biryani': '/menu/chicken_biryani.png',
  'Mutton Biryani': '/menu/mutton_biryani.png',
  'Chicken Home Style': '/menu/chicken_home_style.png',
  'Mutton Home Style': '/menu/mutton_home_style.png',
  'Hyderabadi Murgh Biryani': '/menu/hyderabadi_murgh_biryani.png',
  'Gosht Dum Biryani': '/menu/gosht_dum_biryani.png',
  'Paneer Biryani': '/menu/paneer_biryani.png',
  'Lucknow Dum Biryani': '/menu/lucknow_dum_biryani.png',
  'Butter Chicken': '/menu/butter_chicken.png',
  'Paneer Butter Masala': '/menu/paneer_butter_masala.png',
  'Mutton Rogan Josh': '/menu/mutton_rogan_josh.png',
  'Dal Makhani': '/menu/dal_makhani.png',
  'Chicken Tikka': '/menu/chicken_tikka.png'
};

for (const [name, imgPath] of Object.entries(replacements)) {
  const nameRegex = new RegExp(`(\\\\"${name}\\\\", \\d+, \\\\"(?:v|nv)\\\\", \\\\")[^\\\\]+?(\\\\\")`, 'g');
  content = content.replace(nameRegex, `$1${imgPath}$2`);
}

fs.writeFileSync('src/lib/apana-html.ts', content);
console.log('Replaced local image URLs for available ones.');
