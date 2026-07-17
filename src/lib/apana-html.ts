export const html = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Apana Restaurant — Authentic Biryani & Royal Indian Cuisine</title>
<meta name="description" content="Apana Restaurant serves authentic Hyderabadi biryani, tandoori specialties, kebabs and royal Indian non-veg cuisine. Dine in, order online, or reserve your table." />
<meta property="og:title" content="Apana Restaurant — Authentic Biryani & Royal Indian Cuisine" />
<meta property="og:description" content="Authentic Biryani. Royal Taste. Handcrafted Indian non-veg cuisine served with soul." />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="/favicon.ico" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          serif: ['"Cormorant Garamond"', 'serif'],
          sans: ['Inter', 'sans-serif'],
        },
        colors: {
          maroon: {
            50:'#fdf3f3',100:'#fbe4e4',200:'#f6c7c7',300:'#ec9a9a',
            400:'#dd6666',500:'#c94141',600:'#a92727',700:'#8b1e1e',
            800:'#5c1010',900:'#3d0808',950:'#210404'
          },
          gold: {
            50:'#fdf8ec',100:'#faedc7',200:'#f5da8b',300:'#efc14e',
            400:'#eaac28',500:'#d18d13',600:'#b46b0e',700:'#8f4b0f',
            800:'#763b13',900:'#653114',
          },
          ink: '#0a0605',
        },
        animation: {
          'shimmer': 'shimmer 3s linear infinite',
          'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
          'float': 'float 5s ease-in-out infinite',
        },
        keyframes: {
          shimmer: {'0%':{backgroundPosition:'-200% 0'},'100%':{backgroundPosition:'200% 0'}},
          pulseGlow: {
            '0%,100%':{boxShadow:'0 0 0 0 rgba(234,172,40,0.55),0 0 30px rgba(234,172,40,0.35)'},
            '50%':{boxShadow:'0 0 0 18px rgba(234,172,40,0),0 0 60px rgba(234,172,40,0.55)'}
          },
          float: {'0%,100%':{transform:'translateY(0)'},'50%':{transform:'translateY(-10px)'}},
        }
      }
    }
  }
</script>
<style>
  html { scroll-behavior: smooth; }
  body { background:#0a0605; color:#f5e9d7; font-family:'Inter',sans-serif; overflow-x:hidden; }
  h1,h2,h3,.serif { font-family:'Cormorant Garamond',serif; letter-spacing:.01em; }
  ::selection { background:#eaac28; color:#210404; }

  /* Preloader */
  #preloader{position:fixed;inset:0;background:#0a0605;z-index:100;display:flex;align-items:center;justify-content:center;transition:opacity .8s ease,visibility .8s ease}
  #preloader.hidden{opacity:0;visibility:hidden}
  .loader-ring{width:70px;height:70px;border:3px solid rgba(234,172,40,.15);border-top-color:#eaac28;border-radius:50%;animation:spin 1s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}

  /* Reveal */
  .reveal{opacity:0;transform:translateY(40px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}
  .reveal.in{opacity:1;transform:none}
  .reveal-zoom{opacity:0;transform:scale(1.05);transition:opacity 1.1s ease,transform 1.4s ease}
  .reveal-zoom.in{opacity:1;transform:scale(1)}

  /* Word reveal */
  .word{display:inline-block;opacity:0;transform:translateY(30px);transition:opacity .8s ease,transform .8s ease}
  .word.in{opacity:1;transform:none}

  /* Gradient text */
  .gold-text{background:linear-gradient(90deg,#f5da8b,#eaac28,#f5da8b);-webkit-background-clip:text;background-clip:text;color:transparent;background-size:200% auto;animation:shimmer 5s linear infinite}

  /* Nav underline */
  .nav-link{position:relative;padding:.25rem 0}
  .nav-link::after{content:'';position:absolute;left:0;bottom:-4px;height:2px;width:100%;background:#eaac28;transform:scaleX(0);transform-origin:right;transition:transform .35s ease}
  .nav-link:hover::after,.nav-link.active::after{transform:scaleX(1);transform-origin:left}

  /* Card */
  .menu-card{transition:transform .5s cubic-bezier(.2,.7,.2,1),box-shadow .5s ease,border-color .5s ease}
  .menu-card:hover{transform:translateY(-10px);box-shadow:0 30px 60px -20px rgba(201,65,65,.4),0 0 0 1px rgba(234,172,40,.25)}
  .menu-card:hover .card-img{transform:scale(1.08)}
  .card-img{transition:transform 1s ease}

  /* Tab indicator */
  .tab-btn{position:relative;transition:color .3s}
  .tab-btn.active{color:#eaac28}
  #tab-indicator{position:absolute;bottom:0;height:2px;background:#eaac28;transition:left .45s cubic-bezier(.2,.7,.2,1),width .45s cubic-bezier(.2,.7,.2,1);border-radius:2px}

  /* Floating label */
  .field{position:relative}
  .field input,.field select,.field textarea{width:100%;background:transparent;border:1px solid rgba(234,172,40,.25);border-radius:.5rem;padding:1.25rem 1rem .55rem;color:#f5e9d7;outline:none;transition:border-color .3s}
  .field input:focus,.field select:focus,.field textarea:focus{border-color:#eaac28}
  .field label{position:absolute;left:1rem;top:1rem;color:#b8a58a;pointer-events:none;transition:all .25s ease;font-size:.95rem}
  .field input:focus+label,.field input:not(:placeholder-shown)+label,
  .field select:focus+label,.field select:valid+label,
  .field textarea:focus+label,.field textarea:not(:placeholder-shown)+label{top:.35rem;font-size:.7rem;color:#eaac28;letter-spacing:.08em;text-transform:uppercase}

  /* Gallery */
  .gal-item{overflow:hidden;position:relative;border-radius:.75rem;cursor:pointer}
  .gal-item img{transition:transform .8s ease}
  .gal-item::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,.75));opacity:0;transition:opacity .4s}
  .gal-item:hover img{transform:scale(1.12)}
  .gal-item:hover::after{opacity:1}

  /* Cursor glow on buttons */
  .glow-btn{position:relative;overflow:hidden;isolation:isolate}
  .glow-btn::before{content:'';position:absolute;width:180px;height:180px;background:radial-gradient(circle,rgba(255,220,120,.55),transparent 60%);border-radius:50%;left:var(--x,50%);top:var(--y,50%);transform:translate(-50%,-50%);opacity:0;transition:opacity .3s;pointer-events:none;z-index:-1}
  .glow-btn:hover::before{opacity:1}

  /* Marquee overlay stripe */
  .stripe{background:repeating-linear-gradient(45deg,#eaac28 0 20px,#c94141 20px 40px)}

  /* Mobile menu */
  #mobileMenu{transform:translateX(100%);transition:transform .45s cubic-bezier(.2,.7,.2,1)}
  #mobileMenu.open{transform:translateX(0)}

  /* Testimonial */
  .t-slide{opacity:0;transform:translateY(20px);transition:opacity .7s ease,transform .7s ease;position:absolute;inset:0}
  .t-slide.active{opacity:1;transform:none;position:relative}

  /* Social bounce */
  .social{transition:transform .35s cubic-bezier(.2,.7,.2,1),color .3s}
  .social:hover{transform:translateY(-6px) rotate(-8deg);color:#eaac28}

  /* Parallax hero */
  #heroBg{will-change:transform}

  /* Scrollbar */
  ::-webkit-scrollbar{width:10px;height:10px}
  ::-webkit-scrollbar-track{background:#0a0605}
  ::-webkit-scrollbar-thumb{background:linear-gradient(#8b1e1e,#eaac28);border-radius:10px}
</style>
</head>
<body class="antialiased">

<!-- PRELOADER -->
<div id="preloader">
  <div class="flex flex-col items-center gap-6">
    <div class="loader-ring"></div>
    <div class="serif text-2xl gold-text tracking-widest">APANA</div>
  </div>
</div>

<!-- NAVBAR -->
<header id="navbar" class="fixed top-0 inset-x-0 z-50 transition-all duration-500">
  <nav class="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-5">
    <a href="#home" class="flex items-center gap-2 group">
      <span class="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-maroon-700 grid place-items-center serif font-bold text-ink">A</span>
      <span class="serif text-xl md:text-2xl tracking-wider text-gold-300 group-hover:text-gold-200 transition">APANA</span>
    </a>
    <ul class="hidden lg:flex items-center gap-9 text-sm uppercase tracking-widest text-gold-100/80">
      <li><a href="#home" class="nav-link">Home</a></li>
      <li><a href="#about" class="nav-link">Story</a></li>
      <li><a href="#menu" class="nav-link">Menu</a></li>
      <li><a href="#features" class="nav-link">Why Us</a></li>
      <li><a href="#gallery" class="nav-link">Gallery</a></li>
      <li><a href="#reserve" class="nav-link">Reserve</a></li>
      <li><a href="#contact" class="nav-link">Contact</a></li>
    </ul>
    <a href="#reserve" class="hidden lg:inline-flex glow-btn items-center gap-2 bg-gradient-to-r from-maroon-700 to-maroon-600 hover:from-maroon-600 hover:to-maroon-500 text-gold-100 px-5 py-2.5 rounded-full text-sm tracking-wider uppercase border border-gold-400/40 transition">
      Book Table
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
    </a>
    <button id="hamburger" class="lg:hidden text-gold-200 p-2" aria-label="Menu">
      <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>
  </nav>
</header>

<!-- MOBILE MENU -->
<div id="mobileMenu" class="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-ink/95 backdrop-blur-xl border-l border-gold-500/20 z-50 lg:hidden">
  <div class="p-6 flex justify-between items-center border-b border-gold-500/20">
    <span class="serif text-xl gold-text tracking-widest">APANA</span>
    <button id="closeMenu" class="text-gold-200 p-2" aria-label="Close">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
  </div>
  <ul class="p-6 space-y-5 text-lg uppercase tracking-widest text-gold-100">
    <li><a href="#home" class="mnav block py-2 border-b border-gold-500/10">Home</a></li>
    <li><a href="#about" class="mnav block py-2 border-b border-gold-500/10">Story</a></li>
    <li><a href="#menu" class="mnav block py-2 border-b border-gold-500/10">Menu</a></li>
    <li><a href="#features" class="mnav block py-2 border-b border-gold-500/10">Why Us</a></li>
    <li><a href="#gallery" class="mnav block py-2 border-b border-gold-500/10">Gallery</a></li>
    <li><a href="#reserve" class="mnav block py-2 border-b border-gold-500/10">Reserve</a></li>
    <li><a href="#contact" class="mnav block py-2">Contact</a></li>
  </ul>
  <div class="px-6 mt-4">
    <a href="#reserve" class="mnav block text-center bg-gradient-to-r from-maroon-700 to-gold-500 text-ink font-semibold py-3 rounded-full uppercase tracking-widest text-sm">Book Table</a>
  </div>
</div>

<!-- HERO -->
<section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden">
  <div id="heroBg" class="absolute inset-0">
    <img src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=2000&q=80"
         alt="Steaming plate of biryani" class="w-full h-full object-cover" />
    <div class="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/70 to-ink"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(10,6,5,.9))]"></div>
  </div>

  <div class="relative z-10 text-center px-6 max-w-5xl">
    <p id="heroKicker" class="reveal text-gold-300 uppercase tracking-[0.5em] text-xs md:text-sm mb-6">Since 1998 · Hyderabad</p>
    <h1 class="serif text-5xl sm:text-6xl md:text-8xl leading-[1.05] font-semibold text-gold-100" id="heroTitle">
      <span data-word>Authentic</span>
      <span data-word class="gold-text italic">Biryani.</span><br />
      <span data-word>Royal</span>
      <span data-word>Taste.</span>
    </h1>
    <p class="reveal mt-8 text-lg md:text-xl max-w-2xl mx-auto text-gold-100/70 leading-relaxed">
      Slow-cooked in copper dum pots. Fragrant with saffron and cardamom. Every grain of rice tells a story of royal kitchens and generations of secret recipes.
    </p>
    <div class="reveal mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
      <a href="#menu" class="glow-btn animate-pulse-glow bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-ink font-semibold px-9 py-4 rounded-full uppercase tracking-widest text-sm transition">
        Order Now
      </a>
      <a href="#reserve" class="glow-btn border border-gold-400/50 text-gold-100 hover:bg-gold-400/10 px-9 py-4 rounded-full uppercase tracking-widest text-sm transition">
        Reserve a Table
      </a>
    </div>
  </div>

  <div class="absolute bottom-8 inset-x-0 flex justify-center animate-float text-gold-300/70">
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
  </div>
</section>

<!-- ABOUT -->
<section id="about" class="relative py-24 lg:py-36 px-6">
  <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
    <div class="reveal-zoom relative rounded-2xl overflow-hidden group">
      <img src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80"
           alt="Chef preparing biryani" class="w-full h-[500px] object-cover" />
      <div class="absolute inset-0 bg-gradient-to-tr from-ink/70 via-transparent to-transparent"></div>
      <div class="absolute bottom-6 left-6 bg-ink/70 backdrop-blur border border-gold-400/30 rounded-xl px-5 py-3">
        <div class="serif text-3xl gold-text font-semibold">25+</div>
        <div class="uppercase text-xs tracking-widest text-gold-100/70">Years of Legacy</div>
      </div>
    </div>
    <div>
      <p class="reveal uppercase tracking-[0.4em] text-xs text-gold-400 mb-4">Our Story</p>
      <h2 class="reveal serif text-4xl md:text-6xl leading-tight text-gold-100 mb-6">A recipe born in the <span class="gold-text italic">royal kitchens</span> of the Nizams.</h2>
      <p class="reveal text-gold-100/70 leading-relaxed mb-4">
        Founded by Master Chef Abdul Karim in 1998, Apana began as a modest 12-seat kitchen with a single obsession — the perfect Hyderabadi dum biryani. Three generations later, we still layer basmati by hand, seal every handi with dough, and let the steam do what it has done for centuries.
      </p>
      <p class="reveal text-gold-100/70 leading-relaxed mb-8">
        From smoky tandoori kebabs to slow-simmered curries, every dish honours a tradition older than the walls that hold it.
      </p>
      <div class="reveal flex flex-wrap gap-6">
        <div><div class="serif text-4xl gold-text font-semibold">100%</div><div class="text-xs uppercase tracking-widest text-gold-100/60 mt-1">Halal Certified</div></div>
        <div class="w-px bg-gold-400/20"></div>
        <div><div class="serif text-4xl gold-text font-semibold">Fresh</div><div class="text-xs uppercase tracking-widest text-gold-100/60 mt-1">Daily Sourced</div></div>
        <div class="w-px bg-gold-400/20"></div>
        <div><div class="serif text-4xl gold-text font-semibold">Dum</div><div class="text-xs uppercase tracking-widest text-gold-100/60 mt-1">Slow Cooked</div></div>
      </div>
    </div>
  </div>
</section>

<!-- MENU -->
<section id="menu" class="relative py-24 lg:py-32 px-6 bg-gradient-to-b from-ink via-maroon-950 to-ink">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-14">
      <p class="reveal uppercase tracking-[0.4em] text-xs text-gold-400 mb-3">Our Signature</p>
      <h2 class="reveal serif text-4xl md:text-6xl text-gold-100">The <span class="gold-text italic">Menu</span></h2>
      <p class="reveal mt-4 text-gold-100/60 max-w-xl mx-auto">Handpicked dishes from our royal kitchen — each plated with love and layered with legacy.</p>
    </div>

    <!-- Tabs -->
    <div class="relative flex justify-center flex-wrap gap-2 sm:gap-8 mb-14 border-b border-gold-400/15 max-w-3xl mx-auto">
      <button data-filter="all" class="tab-btn active px-4 py-3 text-sm uppercase tracking-widest text-gold-100/70">All</button>
      <button data-filter="biryani" class="tab-btn px-4 py-3 text-sm uppercase tracking-widest text-gold-100/70">Biryani</button>
      <button data-filter="starter" class="tab-btn px-4 py-3 text-sm uppercase tracking-widest text-gold-100/70">Starters</button>
      <button data-filter="main" class="tab-btn px-4 py-3 text-sm uppercase tracking-widest text-gold-100/70">Main Course</button>
      <button data-filter="dessert" class="tab-btn px-4 py-3 text-sm uppercase tracking-widest text-gold-100/70">Desserts</button>
      <div id="tab-indicator"></div>
    </div>

    <div id="menuGrid" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"></div>
  </div>
</section>

<!-- FEATURES -->
<section id="features" class="relative py-24 lg:py-32 px-6">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16">
      <p class="reveal uppercase tracking-[0.4em] text-xs text-gold-400 mb-3">Why Choose Us</p>
      <h2 class="reveal serif text-4xl md:text-6xl text-gold-100">Crafted with <span class="gold-text italic">care</span>, served with pride.</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
      <!-- feature template repeated -->
      <div class="reveal bg-maroon-950/40 border border-gold-400/15 rounded-2xl p-8 text-center hover:border-gold-400/50 transition">
        <div class="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-gold-400/20 to-maroon-700/40 grid place-items-center mb-5 text-gold-300">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 2C8 8 8 12 12 22c4-10 4-14 0-20z"/></svg>
        </div>
        <h3 class="serif text-xl text-gold-100 mb-2">Fresh Ingredients</h3>
        <p class="text-sm text-gold-100/60 leading-relaxed">Sourced from local farms every morning — nothing frozen, nothing forgotten.</p>
      </div>
      <div class="reveal bg-maroon-950/40 border border-gold-400/15 rounded-2xl p-8 text-center hover:border-gold-400/50 transition">
        <div class="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-gold-400/20 to-maroon-700/40 grid place-items-center mb-5 text-gold-300">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <h3 class="serif text-xl text-gold-100 mb-2">Fast Delivery</h3>
        <p class="text-sm text-gold-100/60 leading-relaxed">Hot handi to your doorstep in under 30 minutes across the city.</p>
      </div>
      <div class="reveal bg-maroon-950/40 border border-gold-400/15 rounded-2xl p-8 text-center hover:border-gold-400/50 transition">
        <div class="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-gold-400/20 to-maroon-700/40 grid place-items-center mb-5 text-gold-300">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 8c-2 0-3 1-3 3s1 3 3 3 3-1 3-3-1-3-3-3zM4 12a8 8 0 1116 0 8 8 0 01-16 0z"/></svg>
        </div>
        <h3 class="serif text-xl text-gold-100 mb-2">Authentic Recipes</h3>
        <p class="text-sm text-gold-100/60 leading-relaxed">Passed down through three generations of master chefs — unchanged, uncompromised.</p>
      </div>
      <div class="reveal bg-maroon-950/40 border border-gold-400/15 rounded-2xl p-8 text-center hover:border-gold-400/50 transition">
        <div class="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-gold-400/20 to-maroon-700/40 grid place-items-center mb-5 text-gold-300">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <h3 class="serif text-xl text-gold-100 mb-2">Hygienic Kitchen</h3>
        <p class="text-sm text-gold-100/60 leading-relaxed">FSSAI-certified prep zone with daily audits and spotless standards.</p>
      </div>
    </div>

    <!-- counters -->
    <div class="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      <div class="reveal"><div class="serif text-5xl md:text-6xl gold-text font-semibold" data-count="500">0</div><div class="uppercase text-xs tracking-widest text-gold-100/60 mt-2">Happy Customers Daily</div></div>
      <div class="reveal"><div class="serif text-5xl md:text-6xl gold-text font-semibold" data-count="50">0</div><div class="uppercase text-xs tracking-widest text-gold-100/60 mt-2">Signature Dishes</div></div>
      <div class="reveal"><div class="serif text-5xl md:text-6xl gold-text font-semibold" data-count="25">0</div><div class="uppercase text-xs tracking-widest text-gold-100/60 mt-2">Years of Legacy</div></div>
      <div class="reveal"><div class="serif text-5xl md:text-6xl gold-text font-semibold" data-count="12">0</div><div class="uppercase text-xs tracking-widest text-gold-100/60 mt-2">Master Chefs</div></div>
    </div>
  </div>
</section>

<!-- GALLERY -->
<section id="gallery" class="relative py-24 lg:py-32 px-6 bg-ink">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-14">
      <p class="reveal uppercase tracking-[0.4em] text-xs text-gold-400 mb-3">Feast for the Eyes</p>
      <h2 class="reveal serif text-4xl md:text-6xl text-gold-100">The <span class="gold-text italic">Gallery</span></h2>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4" id="gallery-grid">
      <!-- populated inline for control over spans -->
      <div class="gal-item reveal row-span-2"><img src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover" alt="Biryani close-up"/></div>
      <div class="gal-item reveal"><img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80" class="w-full h-64 object-cover" alt="Butter chicken"/></div>
      <div class="gal-item reveal"><img src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80" class="w-full h-64 object-cover" alt="Tandoori chicken"/></div>
      <div class="gal-item reveal row-span-2"><img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover" alt="Kebabs"/></div>
      <div class="gal-item reveal"><img src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80" class="w-full h-64 object-cover" alt="Gulab jamun"/></div>
      <div class="gal-item reveal"><img src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80" class="w-full h-64 object-cover" alt="Chicken 65"/></div>
    </div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="relative py-24 lg:py-32 px-6 bg-gradient-to-b from-ink via-maroon-950/50 to-ink">
  <div class="max-w-3xl mx-auto text-center">
    <p class="reveal uppercase tracking-[0.4em] text-xs text-gold-400 mb-3">Kind Words</p>
    <h2 class="reveal serif text-4xl md:text-5xl text-gold-100 mb-14">What our guests <span class="gold-text italic">say</span></h2>

    <div class="relative min-h-[220px]" id="testimonials">
      <div class="t-slide active">
        <div class="text-gold-300 mb-3">★ ★ ★ ★ ★</div>
        <p class="serif text-2xl md:text-3xl italic text-gold-100/90 leading-relaxed">"The chicken biryani at Apana is the closest thing to my grandmother's cooking — smoky, layered, unforgettable."</p>
        <div class="mt-6 text-sm uppercase tracking-widest text-gold-300/80">Ayesha K. · Food Blogger</div>
      </div>
      <div class="t-slide">
        <div class="text-gold-300 mb-3">★ ★ ★ ★ ★</div>
        <p class="serif text-2xl md:text-3xl italic text-gold-100/90 leading-relaxed">"Every visit feels like a royal feast. The tandoori kebabs are hands-down the best in town."</p>
        <div class="mt-6 text-sm uppercase tracking-widest text-gold-300/80">Rahul M. · Regular Guest</div>
      </div>
      <div class="t-slide">
        <div class="text-gold-300 mb-3">★ ★ ★ ★ ★</div>
        <p class="serif text-2xl md:text-3xl italic text-gold-100/90 leading-relaxed">"Warm hospitality, cinematic plating, and butter chicken that made me close my eyes at the first bite."</p>
        <div class="mt-6 text-sm uppercase tracking-widest text-gold-300/80">Priya S. · Traveler</div>
      </div>
    </div>

    <div class="flex justify-center gap-2 mt-8" id="tDots"></div>
  </div>
</section>

<!-- RESERVATION -->
<section id="reserve" class="relative py-24 lg:py-32 px-6">
  <div class="max-w-5xl mx-auto">
    <div class="text-center mb-14">
      <p class="reveal uppercase tracking-[0.4em] text-xs text-gold-400 mb-3">Reservation</p>
      <h2 class="reveal serif text-4xl md:text-6xl text-gold-100">Book your <span class="gold-text italic">table</span></h2>
      <p class="reveal mt-4 text-gold-100/60">A quiet corner, a warm handi, and a night worth remembering.</p>
    </div>
    <form class="reveal bg-maroon-950/40 border border-gold-400/20 rounded-2xl p-8 md:p-10 grid md:grid-cols-2 gap-5" onsubmit="event.preventDefault();alert('Reservation received! We will confirm shortly.');this.reset();">
      <div class="field"><input type="text" required placeholder=" " id="rName"/><label for="rName">Full Name</label></div>
      <div class="field"><input type="tel" required placeholder=" " id="rPhone"/><label for="rPhone">Phone Number</label></div>
      <div class="field"><input type="date" required placeholder=" " id="rDate"/><label for="rDate">Date</label></div>
      <div class="field"><input type="time" required placeholder=" " id="rTime"/><label for="rTime">Time</label></div>
      <div class="field md:col-span-2"><input type="number" min="1" max="20" required placeholder=" " id="rGuests"/><label for="rGuests">Number of Guests</label></div>
      <button type="submit" class="glow-btn md:col-span-2 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 text-ink font-semibold py-4 rounded-full uppercase tracking-widest text-sm transition">Reserve Now</button>
    </form>
  </div>
</section>

<!-- CONTACT -->
<section id="contact" class="relative py-24 lg:py-32 px-6 bg-ink">
  <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">
    <div class="reveal rounded-2xl overflow-hidden border border-gold-400/20 h-[420px]">
      <iframe class="w-full h-full grayscale contrast-125" src="https://www.google.com/maps?q=Hyderabad&output=embed" loading="lazy" title="Apana Restaurant location"></iframe>
    </div>
    <div>
      <p class="reveal uppercase tracking-[0.4em] text-xs text-gold-400 mb-3">Find Us</p>
      <h2 class="reveal serif text-4xl md:text-5xl text-gold-100 mb-8">Come, dine <span class="gold-text italic">with us</span>.</h2>
      <ul class="space-y-5 text-gold-100/80">
        <li class="reveal flex items-start gap-4"><span class="w-10 h-10 rounded-full grid place-items-center bg-maroon-800/50 text-gold-300"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg></span><span><b class="text-gold-200">Address</b><br/>Plot 12, Banjara Hills Road No. 3, Hyderabad, 500034</span></li>
        <li class="reveal flex items-start gap-4"><span class="w-10 h-10 rounded-full grid place-items-center bg-maroon-800/50 text-gold-300"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h2l2 5-2 1a11 11 0 006 6l1-2 5 2v2a2 2 0 01-2 2A16 16 0 013 5z"/></svg></span><span><b class="text-gold-200">Phone</b><br/>+91 98765 43210</span></li>
        <li class="reveal flex items-start gap-4"><span class="w-10 h-10 rounded-full grid place-items-center bg-maroon-800/50 text-gold-300"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></span><span><b class="text-gold-200">Hours</b><br/>Every day · 12:00 PM – 11:30 PM</span></li>
      </ul>
      <div class="reveal flex gap-5 mt-8 text-gold-200/80">
        <a href="#" class="social" aria-label="Instagram"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.9.2 2.3.4.6.2 1 .5 1.5 1s.8.9 1 1.5c.2.4.3 1.1.4 2.3.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.9-.4 2.3-.2.6-.5 1-1 1.5s-.9.8-1.5 1c-.4.2-1.1.3-2.3.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.9-.2-2.3-.4-.6-.2-1-.5-1.5-1s-.8-.9-1-1.5c-.2-.4-.3-1.1-.4-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.9.4-2.3.2-.6.5-1 1-1.5s.9-.8 1.5-1c.4-.2 1.1-.3 2.3-.4C8.4 2.2 8.8 2.2 12 2.2M12 0C8.7 0 8.3 0 7.1.1 5.8.1 5 .3 4.2.6c-.8.3-1.5.7-2.2 1.4C1.3 2.7.9 3.4.6 4.2.3 5 .1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c0 1.3.2 2.1.5 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.6.5 2.9.5C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c1.3 0 2.1-.2 2.9-.5.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.6.5-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c0-1.3-.2-2.1-.5-2.9-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.6-.5-2.9-.5C15.7 0 15.3 0 12 0zm0 5.8A6.2 6.2 0 105.8 12 6.2 6.2 0 0012 5.8zm0 10.2A4 4 0 1116 12a4 4 0 01-4 4zm6.4-11.8a1.4 1.4 0 11-1.4-1.4 1.4 1.4 0 011.4 1.4z"/></svg></a>
        <a href="#" class="social" aria-label="Facebook"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12a10 10 0 10-11.6 9.9v-7H8v-3h2.4V9.5c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.3h-1.2c-1.2 0-1.6.7-1.6 1.5V12h2.7l-.4 3h-2.3v7A10 10 0 0022 12z"/></svg></a>
        <a href="#" class="social" aria-label="X"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.9 2H22l-7.5 8.6L23 22h-7l-5-6.5L4.9 22H2l8-9.2L1 2h7l4.6 6L18.9 2z"/></svg></a>
        <a href="#" class="social" aria-label="WhatsApp"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.9-2-1s-.4-.1-.6.1c-.2.3-.7 1-.9 1.1-.1.2-.3.2-.6.1a8 8 0 01-2.3-1.4 8.5 8.5 0 01-1.6-2c-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5s.2-.3.3-.5.1-.4 0-.5-.6-1.5-.9-2c-.2-.6-.5-.5-.6-.5H8c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3 2.1 3.2 5 4.5c.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2A10 10 0 002 12a10 10 0 001.5 5.3L2 22l4.9-1.5A10 10 0 1012 2z"/></svg></a>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer class="bg-black/60 border-t border-gold-400/15 pt-16 pb-8 px-6">
  <div class="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
    <div>
      <div class="flex items-center gap-2 mb-4">
        <span class="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-maroon-700 grid place-items-center serif font-bold text-ink">A</span>
        <span class="serif text-xl gold-text tracking-widest">APANA</span>
      </div>
      <p class="text-sm text-gold-100/60 leading-relaxed">Authentic biryani, royal taste. Slow-cooked stories from Hyderabad, served on your plate.</p>
    </div>
    <div>
      <h4 class="uppercase text-xs tracking-widest text-gold-300 mb-4">Quick Links</h4>
      <ul class="space-y-2 text-sm text-gold-100/70">
        <li><a href="#menu" class="hover:text-gold-300 transition">Menu</a></li>
        <li><a href="#about" class="hover:text-gold-300 transition">Our Story</a></li>
        <li><a href="#reserve" class="hover:text-gold-300 transition">Reservations</a></li>
        <li><a href="#contact" class="hover:text-gold-300 transition">Contact</a></li>
      </ul>
    </div>
    <div>
      <h4 class="uppercase text-xs tracking-widest text-gold-300 mb-4">Hours</h4>
      <ul class="space-y-2 text-sm text-gold-100/70">
        <li>Mon – Thu · 12:00 – 23:00</li>
        <li>Fri – Sun · 12:00 – 23:30</li>
      </ul>
    </div>
    <div>
      <h4 class="uppercase text-xs tracking-widest text-gold-300 mb-4">Newsletter</h4>
      <p class="text-sm text-gold-100/60 mb-3">Get exclusive dishes & offers.</p>
      <form onsubmit="event.preventDefault();alert('Subscribed!');this.reset();" class="flex">
        <input type="email" required placeholder="Your email" class="flex-1 bg-transparent border border-gold-400/30 rounded-l-full px-4 py-2.5 text-sm outline-none focus:border-gold-300"/>
        <button class="bg-gold-400 hover:bg-gold-300 text-ink px-5 rounded-r-full text-sm font-semibold transition">Join</button>
      </form>
    </div>
  </div>
  <div class="max-w-7xl mx-auto mt-12 pt-6 border-t border-gold-400/10 text-center text-xs text-gold-100/40 tracking-widest">
    © <span id="year"></span> APANA RESTAURANT · CRAFTED WITH LOVE IN HYDERABAD
  </div>
</footer>

<!-- Floating Order Now -->
<a href="#menu" id="floatOrder" class="fixed bottom-6 right-6 z-40 opacity-0 pointer-events-none glow-btn animate-pulse-glow bg-gradient-to-r from-gold-400 to-gold-500 text-ink font-semibold px-5 py-3.5 rounded-full uppercase tracking-widest text-xs shadow-2xl transition-opacity duration-500">
  Order Now
</a>

<!-- Lightbox -->
<div id="lightbox" class="fixed inset-0 bg-ink/95 z-[70] hidden items-center justify-center p-6 cursor-zoom-out">
  <img id="lightboxImg" src="" alt="" class="max-h-[90vh] max-w-[92vw] rounded-xl shadow-2xl border border-gold-400/30"/>
</div>

<script>
/* ==========  MENU DATA  ========== */
const menuItems = [
  {cat:'biryani', name:'Chicken Dum Biryani', price:'₹320', spice:2, desc:'Long-grain basmati layered with tender chicken, saffron and slow-steam magic.', img:'https://images.unsplash.com/photo-1633945274309-2c16c96e5c15?auto=format&fit=crop&w=800&q=80'},
  {cat:'biryani', name:'Mutton Kachchi Biryani', price:'₹420', spice:3, desc:'Raw mutton marinated in yogurt and spices, dum-cooked over charcoal for hours.', img:'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80'},
  {cat:'biryani', name:'Veg Hyderabadi Biryani', price:'₹260', spice:1, desc:'Fresh vegetables, mint and fried onions dum-cooked with fragrant rice.', img:'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80'},
  {cat:'starter', name:'Chicken 65', price:'₹280', spice:3, desc:'Fiery curry-leaf chicken bites — Hyderabad\'s legendary starter.', img:'https://images.unsplash.com/photo-1626777553635-be0aa06a2c6e?auto=format&fit=crop&w=800&q=80'},
  {cat:'starter', name:'Seekh Kebabs', price:'₹340', spice:2, desc:'Char-grilled minced lamb skewers with saffron yogurt dip.', img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80'},
  {cat:'starter', name:'Chicken Fry', price:'₹300', spice:2, desc:'Andhra-style pan-seared chicken with roasted spices and ghee.', img:'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=800&q=80'},
  {cat:'main', name:'Tandoori Chicken', price:'₹380', spice:2, desc:'Whole leg marinated in hung curd, roasted in a clay tandoor.', img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80'},
  {cat:'main', name:'Butter Chicken', price:'₹360', spice:1, desc:'Silky tomato-cream gravy with charred chicken and a swirl of butter.', img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80'},
  {cat:'dessert', name:'Gulab Jamun', price:'₹120', spice:0, desc:'Warm milk dumplings soaked in cardamom-rose syrup.', img:'https://images.unsplash.com/photo-1601303516361-77e0c85f8f04?auto=format&fit=crop&w=800&q=80'},
  {cat:'dessert', name:'Sweet Lassi', price:'₹90', spice:0, desc:'Thick, chilled yogurt drink whipped with saffron & pistachio.', img:'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=800&q=80'},
];

const spiceIcon = n => {
  if(n===0) return '<span class="text-gold-100/50 text-xs uppercase tracking-widest">Sweet</span>';
  return '<span class="text-maroon-400">'+'🌶'.repeat(n)+'</span><span class="text-gold-100/20">'+'🌶'.repeat(3-n)+'</span>';
};

const grid = document.getElementById('menuGrid');
function renderMenu(filter='all'){
  const list = filter==='all' ? menuItems : menuItems.filter(m=>m.cat===filter);
  grid.innerHTML = list.map((m,i)=>`
    <article class="menu-card reveal bg-maroon-950/40 border border-gold-400/15 rounded-2xl overflow-hidden group" style="transition-delay:${i*70}ms">
      <div class="relative h-56 overflow-hidden">
        <img src="${m.img}" alt="${m.name}" class="card-img w-full h-full object-cover" loading="lazy"/>
        <div class="absolute top-3 right-3 bg-ink/70 backdrop-blur px-3 py-1 rounded-full text-gold-300 text-xs uppercase tracking-widest border border-gold-400/30">${m.cat}</div>
      </div>
      <div class="p-6">
        <div class="flex items-start justify-between gap-3 mb-2">
          <h3 class="serif text-2xl text-gold-100">${m.name}</h3>
          <div class="serif text-xl gold-text font-semibold">${m.price}</div>
        </div>
        <p class="text-sm text-gold-100/60 leading-relaxed mb-4">${m.desc}</p>
        <div class="flex items-center justify-between">
          <div class="text-lg">${spiceIcon(m.spice)}</div>
          <button class="text-xs uppercase tracking-widest text-gold-300 hover:text-gold-200 transition">Add +</button>
        </div>
      </div>
    </article>`).join('');
  // observe new
  document.querySelectorAll('#menuGrid .reveal').forEach(el=>io.observe(el));
}

/* ==========  INTERSECTION OBSERVER  ========== */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
},{threshold:.15});
document.querySelectorAll('.reveal, .reveal-zoom').forEach(el=>io.observe(el));

/* ==========  HERO WORD REVEAL  ========== */
window.addEventListener('load',()=>{
  document.querySelectorAll('#heroTitle [data-word]').forEach((w,i)=>{
    w.classList.add('word');
    setTimeout(()=>w.classList.add('in'), 400 + i*220);
  });
});

/* ==========  PRELOADER  ========== */
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('preloader').classList.add('hidden'), 700);
});

/* ==========  NAVBAR SCROLL  ========== */
const nav = document.getElementById('navbar');
const floatBtn = document.getElementById('floatOrder');
window.addEventListener('scroll',()=>{
  const y = window.scrollY;
  if(y>40){ nav.classList.add('bg-ink/85','backdrop-blur-xl','shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)]','py-2'); }
  else{ nav.classList.remove('bg-ink/85','backdrop-blur-xl','shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)]','py-2'); }
  if(y>window.innerHeight*0.9){ floatBtn.classList.remove('opacity-0','pointer-events-none'); floatBtn.classList.add('opacity-100'); }
  else{ floatBtn.classList.add('opacity-0','pointer-events-none'); floatBtn.classList.remove('opacity-100'); }
  // parallax hero
  const hero = document.getElementById('heroBg');
  if(hero && y < window.innerHeight){ hero.style.transform = 'translateY('+(y*0.35)+'px)'; }
});

/* ==========  MOBILE MENU  ========== */
const mm = document.getElementById('mobileMenu');
document.getElementById('hamburger').addEventListener('click',()=>mm.classList.add('open'));
document.getElementById('closeMenu').addEventListener('click',()=>mm.classList.remove('open'));
document.querySelectorAll('.mnav').forEach(a=>a.addEventListener('click',()=>mm.classList.remove('open')));

/* ==========  MENU TABS  ========== */
const tabs = document.querySelectorAll('.tab-btn');
const indicator = document.getElementById('tab-indicator');
function moveIndicator(btn){
  const r = btn.getBoundingClientRect();
  const p = btn.parentElement.getBoundingClientRect();
  indicator.style.left = (r.left - p.left)+'px';
  indicator.style.width = r.width+'px';
}
tabs.forEach(btn=>{
  btn.addEventListener('click',()=>{
    tabs.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    moveIndicator(btn);
    renderMenu(btn.dataset.filter);
  });
});
window.addEventListener('load',()=>moveIndicator(document.querySelector('.tab-btn.active')));
window.addEventListener('resize',()=>moveIndicator(document.querySelector('.tab-btn.active')));
renderMenu('all');

/* ==========  COUNTERS  ========== */
const counters = document.querySelectorAll('[data-count]');
const cio = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target; const target = +el.dataset.count; const dur = 1600; const start = performance.now();
    function tick(t){
      const p = Math.min((t-start)/dur,1);
      el.textContent = Math.floor(target * (1 - Math.pow(1-p,3))) + (p===1?'+':'');
      if(p<1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    cio.unobserve(el);
  });
},{threshold:.5});
counters.forEach(c=>cio.observe(c));

/* ==========  TESTIMONIAL CAROUSEL  ========== */
const slides = document.querySelectorAll('.t-slide');
const dotsWrap = document.getElementById('tDots');
slides.forEach((_,i)=>{
  const d = document.createElement('button');
  d.className='w-2.5 h-2.5 rounded-full bg-gold-400/30 transition';
  d.addEventListener('click',()=>go(i));
  dotsWrap.appendChild(d);
});
let tIdx = 0;
function go(i){
  slides.forEach(s=>s.classList.remove('active'));
  dotsWrap.querySelectorAll('button').forEach(b=>b.classList.remove('bg-gold-400','w-6'));
  slides[i].classList.add('active');
  dotsWrap.children[i].classList.add('bg-gold-400','w-6');
  tIdx = i;
}
go(0);
setInterval(()=>go((tIdx+1)%slides.length), 5500);

/* ==========  LIGHTBOX  ========== */
const lb = document.getElementById('lightbox'); const lbImg = document.getElementById('lightboxImg');
document.querySelectorAll('.gal-item img').forEach(img=>{
  img.parentElement.addEventListener('click',()=>{ lbImg.src = img.src; lb.classList.remove('hidden'); lb.classList.add('flex'); });
});
lb.addEventListener('click',()=>{ lb.classList.add('hidden'); lb.classList.remove('flex'); });

/* ==========  CURSOR GLOW ON BUTTONS  ========== */
document.querySelectorAll('.glow-btn').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r = btn.getBoundingClientRect();
    btn.style.setProperty('--x',(e.clientX-r.left)+'px');
    btn.style.setProperty('--y',(e.clientY-r.top)+'px');
  });
});

/* ==========  FOOTER YEAR  ========== */
document.getElementById('year').textContent = new Date().getFullYear();
</script>
</body>
</html>`;
