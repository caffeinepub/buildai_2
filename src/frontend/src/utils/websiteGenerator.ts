// Pure TypeScript website generator — no external APIs needed
// Generates complete, self-contained HTML websites from a prompt

function detectTemplate(prompt: string): string {
  const p = prompt.toLowerCase();
  if (/portfolio|personal|resume|cv|developer|designer/.test(p))
    return "portfolio";
  if (/shop|store|ecommerce|e-commerce|product|buy|sell|cart/.test(p))
    return "ecommerce";
  if (/blog|article|post|news|magazine|write/.test(p)) return "blog";
  if (/saas|startup|software|app|platform|tool|service/.test(p)) return "saas";
  if (/dashboard|admin|analytics|panel|management/.test(p)) return "dashboard";
  if (/restaurant|food|cafe|menu|eat|dining/.test(p)) return "restaurant";
  if (/fitness|gym|workout|health|yoga|trainer/.test(p)) return "fitness";
  if (/agency|studio|creative|design|marketing|branding/.test(p))
    return "agency";
  if (/anime|manga|figure|cosplay|otaku/.test(p)) return "anime";
  return "landing";
}

function extractTitle(prompt: string, projectName: string): string {
  if (projectName && projectName.length > 0) return projectName;
  const words = prompt.split(" ").slice(0, 4).join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function generateWebsite(prompt: string, projectName: string): string {
  const template = detectTemplate(prompt);
  const title = extractTitle(prompt, projectName);

  switch (template) {
    case "portfolio":
      return generatePortfolio(title, prompt);
    case "ecommerce":
      return generateEcommerce(title, prompt);
    case "blog":
      return generateBlog(title, prompt);
    case "saas":
      return generateSaaS(title, prompt);
    case "dashboard":
      return generateDashboard(title, prompt);
    case "restaurant":
      return generateRestaurant(title, prompt);
    case "fitness":
      return generateFitness(title, prompt);
    case "agency":
      return generateAgency(title, prompt);
    case "anime":
      return generateAnime(title, prompt);
    default:
      return generateLanding(title, prompt);
  }
}

const BASE_STYLES = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; background: #0a0a0f; color: #e8e8f0; line-height: 1.6; }
  a { text-decoration: none; color: inherit; }
  img { max-width: 100%; display: block; }
  .container { max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }
  nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; background: rgba(10,10,20,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255,255,255,0.06); }
  nav .nav-inner { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.5rem; max-width: 1100px; margin: 0 auto; }
  nav .logo { font-size: 1.4rem; font-weight: 800; background: linear-gradient(135deg,#38bdf8,#818cf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  nav ul { display: flex; gap: 2rem; list-style: none; }
  nav ul a { color: #94a3b8; font-size: 0.9rem; font-weight: 500; transition: color 0.2s; }
  nav ul a:hover { color: #38bdf8; }
  .btn { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.65rem 1.5rem; border-radius: 0.5rem; font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.2s; border: none; }
  .btn-primary { background: linear-gradient(135deg,#38bdf8,#818cf8); color: #fff; }
  .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }
  .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #e8e8f0; }
  .btn-outline:hover { border-color: #38bdf8; color: #38bdf8; }
  section { padding: 5rem 0; }
  .section-tag { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #38bdf8; margin-bottom: 0.75rem; }
  h2.section-title { font-size: clamp(1.8rem, 4vw, 2.8rem); font-weight: 800; line-height: 1.15; margin-bottom: 1rem; }
  .section-desc { color: #94a3b8; font-size: 1.05rem; max-width: 520px; }
  .card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 1rem; padding: 1.75rem; transition: transform 0.25s, box-shadow 0.25s; }
  .card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(56,189,248,0.1); }
  footer { background: #050508; border-top: 1px solid rgba(255,255,255,0.06); padding: 2.5rem 0; text-align: center; color: #475569; font-size: 0.9rem; }
  @media (max-width: 768px) { nav ul { display: none; } section { padding: 3.5rem 0; } }
`;

// ─── PORTFOLIO ──────────────────────────────────────────────────────────────────
function generatePortfolio(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title} — Portfolio</title>
<style>
${BASE_STYLES}
.hero{min-height:100vh;display:flex;align-items:center;padding-top:5rem;background:radial-gradient(ellipse 80% 50% at 50% -10%,rgba(56,189,248,0.12),transparent);}
.hero-content{max-width:620px;}
.hero-tag{font-size:0.85rem;color:#38bdf8;font-weight:600;margin-bottom:1rem;}
.hero h1{font-size:clamp(2.5rem,6vw,4.5rem);font-weight:900;line-height:1.05;margin-bottom:1.25rem;}
.hero h1 span{background:linear-gradient(135deg,#38bdf8,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero p{color:#94a3b8;font-size:1.15rem;margin-bottom:2rem;}
.hero-btns{display:flex;gap:1rem;flex-wrap:wrap;}
.skills{display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:2rem;}
.skill-tag{background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.25);color:#38bdf8;padding:0.3rem 0.85rem;border-radius:2rem;font-size:0.8rem;font-weight:600;}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.5rem;}
.project-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:1rem;overflow:hidden;transition:transform 0.25s;}
.project-card:hover{transform:translateY(-4px);}
.project-img{height:180px;background:linear-gradient(135deg,#1e293b,#0f172a);display:flex;align-items:center;justify-content:center;font-size:3rem;}
.project-info{padding:1.25rem;}
.project-info h3{font-weight:700;margin-bottom:0.4rem;}
.project-info p{color:#94a3b8;font-size:0.875rem;}
.project-tags{display:flex;gap:0.5rem;margin-top:0.75rem;flex-wrap:wrap;}
.project-tag{background:rgba(129,140,248,0.1);color:#818cf8;font-size:0.75rem;padding:0.2rem 0.6rem;border-radius:1rem;}
.contact-card{background:rgba(56,189,248,0.05);border:1px solid rgba(56,189,248,0.2);border-radius:1.5rem;padding:3rem;text-align:center;}
.contact-links{display:flex;gap:1rem;justify-content:center;margin-top:1.5rem;flex-wrap:wrap;}
/* Future Drops */
#future-drops{padding:2rem;background:linear-gradient(145deg,#1a1a2e,#16213e);border-radius:1rem;margin:2rem auto;max-width:1200px;}
.future-drops-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1.5rem;margin-top:1.5rem;}
.future-card{background:rgba(255,255,255,0.05);backdrop-filter:blur(4px);border-radius:1rem;padding:1rem;transition:transform 0.3s ease;border:1px solid rgba(255,255,255,0.1);}
.future-card:hover{transform:translateY(-5px);}
.future-card h3{font-size:1.2rem;margin:0.5rem 0;}
.countdown{font-family:monospace;font-size:1.1rem;background:#0f0f1a;display:inline-block;padding:0.3rem 0.8rem;border-radius:2rem;margin:0.5rem 0;}
.release-badge{color:#ffb347;font-weight:bold;}
.notify-btn{background:linear-gradient(135deg,#38bdf8,#818cf8);color:#fff;border:none;padding:0.5rem 1rem;border-radius:0.5rem;cursor:pointer;margin-top:0.5rem;font-weight:600;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo">${title}</span>
    <ul>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#future-drops">Future Drops</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <a href="#contact" class="btn btn-primary">Hire Me</a>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <div class="hero-content">
      <p class="hero-tag">👋 Available for hire</p>
      <h1>I build <span>beautiful digital experiences</span></h1>
      <p>Full-stack developer & designer crafting modern web applications with clean code and pixel-perfect design.</p>
      <div class="hero-btns">
        <a href="#projects" class="btn btn-primary">View Projects</a>
        <a href="#contact" class="btn btn-outline">Get In Touch</a>
      </div>
      <div class="skills">
        <span class="skill-tag">React</span><span class="skill-tag">TypeScript</span><span class="skill-tag">Node.js</span><span class="skill-tag">UI/UX</span><span class="skill-tag">Figma</span><span class="skill-tag">PostgreSQL</span>
      </div>
    </div>
  </div>
</section>
<section id="projects" style="background:#050508;">
  <div class="container">
    <p class="section-tag">My Work</p>
    <h2 class="section-title">Featured Projects</h2>
    <p class="section-desc" style="margin-bottom:2.5rem;">A selection of my recent projects across web, mobile, and design.</p>
    <div class="projects-grid">
      <div class="project-card"><div class="project-img">🚀</div><div class="project-info"><h3>E-commerce Platform</h3><p>Full-stack online store with real-time inventory, payment processing, and analytics dashboard.</p><div class="project-tags"><span class="project-tag">React</span><span class="project-tag">Node.js</span><span class="project-tag">Stripe</span></div></div></div>
      <div class="project-card"><div class="project-img">📱</div><div class="project-info"><h3>Mobile Banking App</h3><p>Fintech application with biometric auth, instant transfers, and spending insights.</p><div class="project-tags"><span class="project-tag">React Native</span><span class="project-tag">GraphQL</span></div></div></div>
      <div class="project-card"><div class="project-img">🤖</div><div class="project-info"><h3>AI Dashboard</h3><p>Data visualization platform powered by machine learning models for business insights.</p><div class="project-tags"><span class="project-tag">TypeScript</span><span class="project-tag">Python</span><span class="project-tag">D3.js</span></div></div></div>
    </div>
  </div>
</section>
<section id="future-drops">
  <h2>🔮 Future Drops</h2>
  <div class="future-drops-grid" id="futureDropsGrid"></div>
</section>
<section id="contact">
  <div class="container">
    <div class="contact-card">
      <p class="section-tag">Let's Talk</p>
      <h2 class="section-title">Ready to work together?</h2>
      <p style="color:#94a3b8;margin-bottom:1.5rem;">I'm currently available for freelance projects and full-time roles. Let's build something amazing.</p>
      <a href="mailto:hello@${title.toLowerCase().replace(/\s+/g, "")}.dev" class="btn btn-primary">📧 Email Me</a>
      <div class="contact-links">
        <a href="#" class="btn btn-outline">GitHub</a>
        <a href="#" class="btn btn-outline">LinkedIn</a>
        <a href="#" class="btn btn-outline">Twitter/X</a>
      </div>
    </div>
  </div>
</section>
<footer><div class="container"><p>© ${new Date().getFullYear()} ${title}. Built with ❤️</p></div></footer>
<script>
const futureDrops=[{title:"Jujutsu Kaisen - Gojo Satoru 1/7 Scale",releaseDate:"2026-06-15T00:00:00",image:"https://via.placeholder.com/300x200/1a1a2e/38bdf8?text=Gojo"},{title:"Demon Slayer - Tengen Uzui DX Edition",releaseDate:"2026-07-01T00:00:00",image:"https://via.placeholder.com/300x200/1a1a2e/818cf8?text=Tengen"},{title:"One Piece - Gear 5 Luffy (Limited)",releaseDate:"2026-08-20T00:00:00",image:"https://via.placeholder.com/300x200/1a1a2e/f472b6?text=Luffy+G5"}];
function renderFutureDrops(){const container=document.getElementById('futureDropsGrid');if(!container)return;container.innerHTML=futureDrops.map(item=>{const diff=new Date(item.releaseDate).getTime()-Date.now();let countdownText=diff>0?Math.floor(diff/86400000)+'d '+Math.floor((diff%86400000)/3600000)+'h':'Released!';return'<div class="future-card"><img src="'+item.image+'" alt="'+item.title+'" style="width:100%;border-radius:8px;"><h3>'+item.title+'</h3><div class="countdown">⏳ '+countdownText+'</div><div class="release-badge">📅 '+new Date(item.releaseDate).toDateString()+'</div><button class="notify-btn" data-title="'+item.title+'">🔔 Notify Me</button></div>';}).join('');document.querySelectorAll('.notify-btn').forEach(btn=>{btn.addEventListener('click',()=>{alert('You\'ll be notified when "'+btn.getAttribute('data-title')+'" drops! (Demo)');});});}
renderFutureDrops();
</script>
</body>
</html>`;
}

// ─── ECOMMERCE ──────────────────────────────────────────────────────────────────
function generateEcommerce(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title} — Shop</title>
<style>
${BASE_STYLES}
.hero{padding:8rem 0 5rem;background:radial-gradient(ellipse 70% 60% at 50% 0,rgba(129,140,248,0.12),transparent);text-align:center;}
.hero h1{font-size:clamp(2.2rem,5vw,4rem);font-weight:900;margin-bottom:1rem;}
.hero h1 span{background:linear-gradient(135deg,#f472b6,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero p{color:#94a3b8;font-size:1.1rem;max-width:500px;margin:0 auto 2rem;}
.categories{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-bottom:3rem;}
.category-btn{padding:0.5rem 1.25rem;border-radius:2rem;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.04);color:#94a3b8;cursor:pointer;font-size:0.875rem;transition:all 0.2s;}
.category-btn:hover,.category-btn.active{background:linear-gradient(135deg,#f472b6,#818cf8);border-color:transparent;color:#fff;}
.products-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1.5rem;}
.product-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:1rem;overflow:hidden;transition:transform 0.25s;cursor:pointer;}
.product-card:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(244,114,182,0.12);}
.product-img{height:200px;display:flex;align-items:center;justify-content:center;font-size:4rem;background:rgba(255,255,255,0.03);}
.product-info{padding:1rem;}
.product-name{font-weight:700;margin-bottom:0.25rem;}
.product-price{color:#f472b6;font-weight:800;font-size:1.1rem;}
.product-old-price{color:#475569;text-decoration:line-through;font-size:0.85rem;margin-left:0.5rem;}
.add-to-cart{width:100%;margin-top:0.75rem;background:linear-gradient(135deg,#f472b6,#818cf8);color:#fff;border:none;padding:0.6rem;border-radius:0.5rem;font-weight:600;cursor:pointer;transition:opacity 0.2s;}
.add-to-cart:hover{opacity:0.85;}
.cart-badge{position:fixed;bottom:2rem;right:2rem;background:linear-gradient(135deg,#f472b6,#818cf8);color:#fff;border-radius:1rem;padding:0.75rem 1.25rem;font-weight:700;box-shadow:0 8px 24px rgba(244,114,182,0.4);cursor:pointer;z-index:200;}
/* Future Drops */
#future-drops{padding:2rem;background:linear-gradient(145deg,#1a1a2e,#16213e);border-radius:1rem;margin:2rem auto;max-width:1200px;}
.future-drops-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1.5rem;margin-top:1.5rem;}
.future-card{background:rgba(255,255,255,0.05);backdrop-filter:blur(4px);border-radius:1rem;padding:1rem;transition:transform 0.3s ease;border:1px solid rgba(255,255,255,0.1);}
.future-card:hover{transform:translateY(-5px);}
.future-card h3{font-size:1.2rem;margin:0.5rem 0;}
.countdown{font-family:monospace;font-size:1.1rem;background:#0f0f1a;display:inline-block;padding:0.3rem 0.8rem;border-radius:2rem;margin:0.5rem 0;}
.release-badge{color:#ffb347;font-weight:bold;}
.notify-btn{background:linear-gradient(135deg,#f472b6,#818cf8);color:#fff;border:none;padding:0.5rem 1rem;border-radius:0.5rem;cursor:pointer;margin-top:0.5rem;font-weight:600;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo">${title}</span>
    <ul>
      <li><a href="#products">Shop</a></li>
      <li><a href="#future-drops">Upcoming</a></li>
      <li><a href="#">About</a></li>
    </ul>
    <a href="#" class="btn btn-primary">🛒 Cart (0)</a>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <p class="section-tag">New Collection 2026</p>
    <h1>Discover <span>Premium Products</span></h1>
    <p>Curated items crafted for quality and style. Free shipping on orders over ₹999.</p>
    <a href="#products" class="btn btn-primary">Shop Now →</a>
  </div>
</section>
<section id="products">
  <div class="container">
    <div class="categories">
      <button class="category-btn active">All</button>
      <button class="category-btn">New</button>
      <button class="category-btn">Popular</button>
      <button class="category-btn">Sale</button>
    </div>
    <div class="products-grid">
      <div class="product-card"><div class="product-img">👕</div><div class="product-info"><div class="product-name">Premium T-Shirt</div><span class="product-price">₹799</span><span class="product-old-price">₹1299</span><button class="add-to-cart">Add to Cart</button></div></div>
      <div class="product-card"><div class="product-img">🎒</div><div class="product-info"><div class="product-name">Urban Backpack</div><span class="product-price">₹2499</span><button class="add-to-cart">Add to Cart</button></div></div>
      <div class="product-card"><div class="product-img">⌚</div><div class="product-info"><div class="product-name">Smart Watch</div><span class="product-price">₹4999</span><span class="product-old-price">₹6999</span><button class="add-to-cart">Add to Cart</button></div></div>
      <div class="product-card"><div class="product-img">🎧</div><div class="product-info"><div class="product-name">Wireless Earbuds</div><span class="product-price">₹3499</span><button class="add-to-cart">Add to Cart</button></div></div>
      <div class="product-card"><div class="product-img">👟</div><div class="product-info"><div class="product-name">Street Sneakers</div><span class="product-price">₹3299</span><span class="product-old-price">₹4999</span><button class="add-to-cart">Add to Cart</button></div></div>
      <div class="product-card"><div class="product-img">🧢</div><div class="product-info"><div class="product-name">Streetwear Cap</div><span class="product-price">₹699</span><button class="add-to-cart">Add to Cart</button></div></div>
    </div>
  </div>
</section>
<section id="future-drops">
  <h2>🔮 Future Drops</h2>
  <div class="future-drops-grid" id="futureDropsGrid"></div>
</section>
<footer><div class="container"><p>© ${new Date().getFullYear()} ${title}. All rights reserved. | Free shipping above ₹999 | COD Available</p></div></footer>
<div class="cart-badge" id="cartBadge">🛒 0 items — ₹0</div>
<script>
let cartCount=0,cartTotal=0;
document.querySelectorAll('.add-to-cart').forEach(btn=>{btn.addEventListener('click',function(){const priceEl=this.closest('.product-info').querySelector('.product-price');const price=parseInt(priceEl.textContent.replace(/[^0-9]/g,''));cartCount++;cartTotal+=price;document.getElementById('cartBadge').textContent='🛒 '+cartCount+' items — ₹'+cartTotal.toLocaleString();this.textContent='✓ Added!';this.style.background='linear-gradient(135deg,#22c55e,#16a34a)';setTimeout(()=>{this.textContent='Add to Cart';this.style.background='';},1500);});});
document.querySelectorAll('.category-btn').forEach(b=>{b.addEventListener('click',function(){document.querySelectorAll('.category-btn').forEach(x=>x.classList.remove('active'));this.classList.add('active');});});
const futureDrops=[{title:"Jujutsu Kaisen - Gojo Satoru 1/7 Scale",releaseDate:"2026-06-15T00:00:00",image:"https://via.placeholder.com/300x200/1a1a2e/f472b6?text=Gojo"},{title:"Demon Slayer - Tengen Uzui DX Edition",releaseDate:"2026-07-01T00:00:00",image:"https://via.placeholder.com/300x200/1a1a2e/818cf8?text=Tengen"},{title:"One Piece - Gear 5 Luffy (Limited)",releaseDate:"2026-08-20T00:00:00",image:"https://via.placeholder.com/300x200/1a1a2e/38bdf8?text=Luffy+G5"}];
function renderFutureDrops(){const container=document.getElementById('futureDropsGrid');if(!container)return;container.innerHTML=futureDrops.map(item=>{const diff=new Date(item.releaseDate).getTime()-Date.now();let countdownText=diff>0?Math.floor(diff/86400000)+'d '+Math.floor((diff%86400000)/3600000)+'h':'Released!';return'<div class="future-card"><img src="'+item.image+'" alt="'+item.title+'" style="width:100%;border-radius:8px;"><h3>'+item.title+'</h3><div class="countdown">⏳ '+countdownText+'</div><div class="release-badge">📅 '+new Date(item.releaseDate).toDateString()+'</div><button class="notify-btn" data-title="'+item.title+'">🔔 Notify Me</button></div>';}).join('');document.querySelectorAll('.notify-btn').forEach(btn=>{btn.addEventListener('click',()=>{alert('You\'ll be notified when "'+btn.getAttribute('data-title')+'" drops!');});});}
renderFutureDrops();
</script>
</body>
</html>`;
}

// ─── BLOG ────────────────────────────────────────────────────────────────────────
function generateBlog(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title} — Blog</title>
<style>
${BASE_STYLES}
.hero{padding:8rem 0 4rem;text-align:center;}
.hero h1{font-size:clamp(2rem,5vw,3.5rem);font-weight:900;margin-bottom:1rem;}
.hero h1 span{background:linear-gradient(135deg,#34d399,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero p{color:#94a3b8;max-width:500px;margin:0 auto 2rem;}
.posts-grid{display:grid;grid-template-columns:2fr 1fr;gap:2rem;}
@media(max-width:768px){.posts-grid{grid-template-columns:1fr;}}
.featured-post{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:1rem;overflow:hidden;}
.post-img{height:260px;display:flex;align-items:center;justify-content:center;font-size:5rem;background:linear-gradient(135deg,#1e293b,#0f172a);}
.post-content{padding:1.5rem;}
.post-tag{font-size:0.75rem;font-weight:700;text-transform:uppercase;color:#34d399;letter-spacing:0.1em;margin-bottom:0.5rem;}
.post-title{font-size:1.4rem;font-weight:800;margin-bottom:0.75rem;line-height:1.3;}
.post-excerpt{color:#94a3b8;font-size:0.9rem;margin-bottom:1rem;}
.post-meta{display:flex;align-items:center;gap:1rem;font-size:0.8rem;color:#475569;}
.sidebar{display:flex;flex-direction:column;gap:1.5rem;}
.sidebar-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:1rem;padding:1.25rem;}
.sidebar-card h3{font-weight:700;margin-bottom:1rem;font-size:0.95rem;}
.post-list{list-style:none;display:flex;flex-direction:column;gap:0.75rem;}
.post-list li{font-size:0.875rem;color:#94a3b8;cursor:pointer;padding-bottom:0.75rem;border-bottom:1px solid rgba(255,255,255,0.05);}
.post-list li:hover{color:#38bdf8;}
.tag-cloud{display:flex;flex-wrap:wrap;gap:0.5rem;}
.tag-item{background:rgba(52,211,153,0.1);border:1px solid rgba(52,211,153,0.2);color:#34d399;padding:0.25rem 0.7rem;border-radius:1rem;font-size:0.75rem;cursor:pointer;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo">${title}</span>
    <ul>
      <li><a href="#posts">Articles</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#newsletter">Newsletter</a></li>
    </ul>
    <a href="#newsletter" class="btn btn-primary">Subscribe</a>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <p class="section-tag">Latest Stories</p>
    <h1>Ideas worth <span>reading</span></h1>
    <p>Deep dives, tutorials, and perspectives on technology, design, and the future.</p>
  </div>
</section>
<section id="posts">
  <div class="container">
    <div class="posts-grid">
      <div>
        <div class="featured-post">
          <div class="post-img">✍️</div>
          <div class="post-content">
            <p class="post-tag">Featured</p>
            <h2 class="post-title">The Future of Web Development in the AI Age</h2>
            <p class="post-excerpt">Exploring how artificial intelligence is transforming how we build, test, and deploy modern web applications...</p>
            <div class="post-meta"><span>Jan 2026</span><span>·</span><span>8 min read</span></div>
          </div>
        </div>
      </div>
      <div class="sidebar">
        <div class="sidebar-card">
          <h3>Recent Posts</h3>
          <ul class="post-list">
            <li>10 TypeScript Tricks You Wish You Knew</li>
            <li>Building with React Server Components</li>
            <li>Database Design Patterns for Scale</li>
            <li>CSS Grid vs Flexbox: When to Use What</li>
            <li>The Art of Writing Clean Code</li>
          </ul>
        </div>
        <div class="sidebar-card">
          <h3>Topics</h3>
          <div class="tag-cloud">
            <span class="tag-item">React</span><span class="tag-item">TypeScript</span><span class="tag-item">CSS</span><span class="tag-item">AI</span><span class="tag-item">Career</span><span class="tag-item">Tools</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<section id="newsletter" style="background:#050508;">
  <div class="container" style="text-align:center;">
    <p class="section-tag">Newsletter</p>
    <h2 class="section-title">Stay in the loop</h2>
    <p class="section-desc" style="margin:0 auto 2rem;">Get the best articles delivered to your inbox every week.</p>
    <form style="display:flex;gap:0.75rem;max-width:400px;margin:0 auto;" onsubmit="event.preventDefault();alert('Subscribed!');">
      <input type="email" placeholder="your@email.com" style="flex:1;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:0.5rem;padding:0.65rem 1rem;color:#e8e8f0;outline:none;" required/>
      <button class="btn btn-primary" type="submit">Subscribe</button>
    </form>
  </div>
</section>
<footer><div class="container"><p>© ${new Date().getFullYear()} ${title}. Crafted with curiosity.</p></div></footer>
</body>
</html>`;
}

// ─── SAAS ────────────────────────────────────────────────────────────────────────
function generateSaaS(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title}</title>
<style>
${BASE_STYLES}
.hero{padding:9rem 0 5rem;text-align:center;background:radial-gradient(ellipse 80% 60% at 50% -10%,rgba(99,102,241,0.18),transparent);}
.hero h1{font-size:clamp(2.2rem,5vw,4.2rem);font-weight:900;line-height:1.08;margin-bottom:1.25rem;}
.hero h1 span{background:linear-gradient(135deg,#6366f1,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero p{color:#94a3b8;font-size:1.15rem;max-width:550px;margin:0 auto 2.5rem;}
.hero-cta{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;}
.features-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem;}
.feature-card{padding:1.75rem;border-radius:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);}
.feature-icon{font-size:2rem;margin-bottom:1rem;}
.feature-card h3{font-weight:700;margin-bottom:0.5rem;}
.feature-card p{color:#94a3b8;font-size:0.875rem;}
.pricing-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.5rem;}
.price-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:1.25rem;padding:2rem;text-align:center;}
.price-card.featured{border-color:#6366f1;background:rgba(99,102,241,0.08);box-shadow:0 0 40px rgba(99,102,241,0.15);}
.price-card h3{font-weight:800;margin-bottom:0.5rem;}
.price-amount{font-size:2.5rem;font-weight:900;color:#6366f1;}
.price-amount small{font-size:1rem;color:#94a3b8;}
.price-features{list-style:none;margin:1.5rem 0;display:flex;flex-direction:column;gap:0.6rem;font-size:0.875rem;color:#94a3b8;text-align:left;}
.price-features li::before{content:'✓ ';color:#6366f1;font-weight:700;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo">${title}</span>
    <ul>
      <li><a href="#features">Features</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#">Docs</a></li>
    </ul>
    <div style="display:flex;gap:0.75rem;">
      <a href="#" class="btn btn-outline">Login</a>
      <a href="#" class="btn btn-primary">Start Free</a>
    </div>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <div style="display:inline-flex;align-items:center;gap:0.5rem;background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.3);border-radius:2rem;padding:0.35rem 1rem;font-size:0.8rem;color:#818cf8;margin-bottom:1.5rem;">🚀 Now in Public Beta</div>
    <h1>Build products<br/><span>10x faster</span> with AI</h1>
    <p>${title} helps teams ship faster by automating the boring parts of software development.</p>
    <div class="hero-cta">
      <a href="#" class="btn btn-primary" style="font-size:1rem;padding:0.8rem 2rem;">Get Started Free →</a>
      <a href="#" class="btn btn-outline" style="font-size:1rem;padding:0.8rem 2rem;">Watch Demo</a>
    </div>
    <p style="color:#475569;font-size:0.8rem;margin-top:1rem;">No credit card required · Free forever plan</p>
  </div>
</section>
<section id="features" style="background:#050508;">
  <div class="container">
    <p class="section-tag" style="text-align:center;">Why ${title}</p>
    <h2 class="section-title" style="text-align:center;margin:0 auto 2.5rem;">Everything you need to ship faster</h2>
    <div class="features-grid">
      <div class="feature-card"><div class="feature-icon">⚡</div><h3>Instant Setup</h3><p>Get started in under 2 minutes. No complex configuration needed.</p></div>
      <div class="feature-card"><div class="feature-icon">🤖</div><h3>AI-Powered</h3><p>Let AI handle the repetitive work so you can focus on what matters.</p></div>
      <div class="feature-card"><div class="feature-icon">🔒</div><h3>Enterprise Security</h3><p>SOC 2 compliant with end-to-end encryption and SSO support.</p></div>
      <div class="feature-card"><div class="feature-icon">📊</div><h3>Real-time Analytics</h3><p>Understand your users with detailed insights and dashboards.</p></div>
      <div class="feature-card"><div class="feature-icon">🔌</div><h3>100+ Integrations</h3><p>Connect with all your existing tools via our robust API.</p></div>
      <div class="feature-card"><div class="feature-icon">🌍</div><h3>Global Scale</h3><p>Auto-scaling infrastructure across 20+ regions worldwide.</p></div>
    </div>
  </div>
</section>
<section id="pricing">
  <div class="container">
    <p class="section-tag" style="text-align:center;">Simple Pricing</p>
    <h2 class="section-title" style="text-align:center;margin:0 auto 2.5rem;">Start free, scale as you grow</h2>
    <div class="pricing-grid">
      <div class="price-card"><h3>Starter</h3><div class="price-amount">₹0<small>/mo</small></div><ul class="price-features"><li>5 projects</li><li>Basic analytics</li><li>Community support</li><li>1 team member</li></ul><a href="#" class="btn btn-outline" style="width:100%;">Get Started</a></div>
      <div class="price-card featured"><h3>Pro ⭐</h3><div class="price-amount">₹999<small>/mo</small></div><ul class="price-features"><li>Unlimited projects</li><li>Advanced analytics</li><li>Priority support</li><li>10 team members</li><li>Custom domain</li></ul><a href="#" class="btn btn-primary" style="width:100%;">Start Free Trial</a></div>
      <div class="price-card"><h3>Enterprise</h3><div class="price-amount" style="font-size:1.8rem;">Custom</div><ul class="price-features"><li>Everything in Pro</li><li>Dedicated support</li><li>SLA guarantee</li><li>Unlimited members</li><li>On-premise option</li></ul><a href="#" class="btn btn-outline" style="width:100%;">Contact Sales</a></div>
    </div>
  </div>
</section>
<footer><div class="container"><p>© ${new Date().getFullYear()} ${title}. Building the future, one line at a time.</p></div></footer>
</body>
</html>`;
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────────
function generateDashboard(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title} — Dashboard</title>
<style>
body{font-family:'Segoe UI',system-ui,sans-serif;background:#080b12;color:#e2e8f0;margin:0;display:flex;min-height:100vh;}
.sidebar{width:220px;background:#0d1117;border-right:1px solid rgba(255,255,255,0.06);padding:1.5rem 0;display:flex;flex-direction:column;position:fixed;top:0;bottom:0;left:0;}
.sidebar .logo{font-size:1.2rem;font-weight:800;padding:0 1.5rem 1.5rem;background:linear-gradient(135deg,#38bdf8,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:1rem;}
.nav-item{display:flex;align-items:center;gap:0.75rem;padding:0.65rem 1.5rem;color:#64748b;font-size:0.875rem;cursor:pointer;transition:all 0.15s;border-radius:0 0.5rem 0.5rem 0;margin-right:0.75rem;}
.nav-item:hover,.nav-item.active{background:rgba(56,189,248,0.08);color:#38bdf8;}
.main{margin-left:220px;flex:1;padding:2rem;}
.topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:2rem;}
.topbar h1{font-size:1.5rem;font-weight:800;}
.topbar .user{display:flex;align-items:center;gap:0.75rem;}
.avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#38bdf8,#818cf8);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.875rem;}
.metrics{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1rem;margin-bottom:2rem;}
.metric-card{background:#0d1117;border:1px solid rgba(255,255,255,0.06);border-radius:0.75rem;padding:1.25rem;}
.metric-label{font-size:0.75rem;color:#64748b;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;}
.metric-value{font-size:1.8rem;font-weight:800;margin-bottom:0.25rem;}
.metric-change{font-size:0.75rem;}
.metric-change.up{color:#22c55e;}
.metric-change.down{color:#ef4444;}
.table-card{background:#0d1117;border:1px solid rgba(255,255,255,0.06);border-radius:0.75rem;overflow:hidden;}
.table-header{padding:1rem 1.5rem;font-weight:700;border-bottom:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center;}
 table{width:100%;border-collapse:collapse;}td,th{padding:0.85rem 1.5rem;text-align:left;font-size:0.875rem;}th{color:#64748b;font-weight:600;border-bottom:1px solid rgba(255,255,255,0.04);}tr:hover td{background:rgba(255,255,255,0.02);}
.badge{display:inline-block;padding:0.2rem 0.6rem;border-radius:1rem;font-size:0.7rem;font-weight:700;}
.badge-green{background:rgba(34,197,94,0.15);color:#22c55e;}
.badge-yellow{background:rgba(234,179,8,0.15);color:#eab308;}
.badge-red{background:rgba(239,68,68,0.15);color:#ef4444;}
</style>
</head>
<body>
<div class="sidebar">
  <div class="logo">${title}</div>
  <div class="nav-item active">📊 Overview</div>
  <div class="nav-item">👥 Users</div>
  <div class="nav-item">📦 Products</div>
  <div class="nav-item">💰 Revenue</div>
  <div class="nav-item">📈 Analytics</div>
  <div class="nav-item">⚙️ Settings</div>
</div>
<div class="main">
  <div class="topbar">
    <h1>Dashboard Overview</h1>
    <div class="user">
      <span style="color:#64748b;font-size:0.875rem;">Admin Panel</span>
      <div class="avatar">A</div>
    </div>
  </div>
  <div class="metrics">
    <div class="metric-card"><div class="metric-label">Total Revenue</div><div class="metric-value" style="color:#38bdf8;">₹2.4L</div><div class="metric-change up">↑ 12.5% this month</div></div>
    <div class="metric-card"><div class="metric-label">Active Users</div><div class="metric-value" style="color:#818cf8;">8,421</div><div class="metric-change up">↑ 8.2% this week</div></div>
    <div class="metric-card"><div class="metric-label">New Orders</div><div class="metric-value" style="color:#34d399;">342</div><div class="metric-change up">↑ 3.1% today</div></div>
    <div class="metric-card"><div class="metric-label">Bounce Rate</div><div class="metric-value" style="color:#f87171;">24.1%</div><div class="metric-change down">↓ 2.3% improvement</div></div>
  </div>
  <div class="table-card">
    <div class="table-header"><span>Recent Transactions</span><span style="font-size:0.8rem;color:#64748b;font-weight:400;">Last 7 days</span></div>
    <table>
      <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
      <tbody>
        <tr><td>#ORD-001</td><td>Aman Sharma</td><td>₹2,499</td><td><span class="badge badge-green">Paid</span></td><td>Today</td></tr>
        <tr><td>#ORD-002</td><td>Priya Patel</td><td>₹799</td><td><span class="badge badge-green">Paid</span></td><td>Today</td></tr>
        <tr><td>#ORD-003</td><td>Rahul Verma</td><td>₹4,999</td><td><span class="badge badge-yellow">Pending</span></td><td>Yesterday</td></tr>
        <tr><td>#ORD-004</td><td>Sneha Gupta</td><td>₹1,299</td><td><span class="badge badge-red">Failed</span></td><td>2 days ago</td></tr>
        <tr><td>#ORD-005</td><td>Dev Khanna</td><td>₹3,499</td><td><span class="badge badge-green">Paid</span></td><td>2 days ago</td></tr>
      </tbody>
    </table>
  </div>
</div>
</body>
</html>`;
}

// ─── RESTAURANT ──────────────────────────────────────────────────────────────────
function generateRestaurant(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title}</title>
<style>
${BASE_STYLES}
body{background:#0c0902;}
.hero{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding-top:4rem;background:linear-gradient(to bottom,rgba(12,9,2,0.7),rgba(12,9,2,0.95)),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200') center/cover no-repeat;}
.hero h1{font-size:clamp(2.5rem,6vw,5rem);font-weight:900;margin-bottom:1rem;}
.hero h1 span{color:#f59e0b;}
.hero p{color:#d4a574;font-size:1.1rem;max-width:450px;margin:0 auto 2.5rem;}
.menu-tabs{display:flex;gap:0.5rem;margin-bottom:2rem;flex-wrap:wrap;}
.menu-tab{padding:0.5rem 1.25rem;border-radius:2rem;border:1px solid rgba(245,158,11,0.3);color:#d4a574;cursor:pointer;font-size:0.875rem;background:transparent;transition:all 0.2s;}
.menu-tab.active,.menu-tab:hover{background:#f59e0b;color:#0c0902;border-color:#f59e0b;}
.menu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.25rem;}
.menu-item{background:rgba(255,255,255,0.03);border:1px solid rgba(245,158,11,0.12);border-radius:0.75rem;padding:1.25rem;}
.menu-item .emoji{font-size:2.5rem;margin-bottom:0.75rem;}
.menu-item h3{font-weight:700;margin-bottom:0.4rem;}
.menu-item p{color:#92764a;font-size:0.85rem;margin-bottom:0.75rem;}
.menu-item .price{color:#f59e0b;font-weight:800;font-size:1.1rem;}
.reservation-form{background:rgba(245,158,11,0.05);border:1px solid rgba(245,158,11,0.15);border-radius:1rem;padding:2.5rem;max-width:540px;margin:0 auto;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem;}
.form-group{display:flex;flex-direction:column;gap:0.4rem;}
.form-group label{font-size:0.8rem;color:#92764a;font-weight:600;}
.form-group input,.form-group select{background:rgba(255,255,255,0.04);border:1px solid rgba(245,158,11,0.2);border-radius:0.5rem;padding:0.6rem 0.85rem;color:#e8e8f0;outline:none;font-size:0.9rem;}
.form-group input:focus,.form-group select:focus{border-color:#f59e0b;}
.form-group select option{background:#1a1409;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo" style="color:#f59e0b;-webkit-text-fill-color:#f59e0b;">${title}</span>
    <ul>
      <li><a href="#menu">Menu</a></li>
      <li><a href="#reservation">Reserve</a></li>
      <li><a href="#">About</a></li>
    </ul>
    <a href="#reservation" class="btn" style="background:#f59e0b;color:#0c0902;">Book Table</a>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <p style="color:#f59e0b;font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.15em;margin-bottom:0.75rem;">Est. 2020</p>
    <h1>Flavors that <span>last forever</span></h1>
    <p>Authentic cuisine crafted with the finest ingredients. Every bite tells a story.</p>
    <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
      <a href="#menu" class="btn" style="background:#f59e0b;color:#0c0902;font-size:1rem;">View Menu</a>
      <a href="#reservation" class="btn btn-outline" style="border-color:rgba(245,158,11,0.5);color:#f59e0b;">Reserve Table</a>
    </div>
  </div>
</section>
<section id="menu">
  <div class="container">
    <p class="section-tag" style="color:#f59e0b;">Our Menu</p>
    <h2 class="section-title" style="margin-bottom:2rem;">Crafted with passion</h2>
    <div class="menu-tabs">
      <button class="menu-tab active">Starters</button>
      <button class="menu-tab">Mains</button>
      <button class="menu-tab">Desserts</button>
      <button class="menu-tab">Drinks</button>
    </div>
    <div class="menu-grid">
      <div class="menu-item"><div class="emoji">🥗</div><h3>Garden Fresh Salad</h3><p>Crispy greens, cherry tomatoes, cucumber with house dressing</p><div class="price">₹299</div></div>
      <div class="menu-item"><div class="emoji">🍲</div><h3>Dal Makhani</h3><p>Slow-cooked black lentils in rich buttery tomato gravy</p><div class="price">₹349</div></div>
      <div class="menu-item"><div class="emoji">🍗</div><h3>Tandoori Chicken</h3><p>Half chicken marinated in spices, grilled in clay oven</p><div class="price">₹599</div></div>
      <div class="menu-item"><div class="emoji">🍛</div><h3>Biryani Royale</h3><p>Fragrant basmati rice with tender meat and saffron</p><div class="price">₹449</div></div>
    </div>
  </div>
</section>
<section id="reservation" style="background:#050301;">
  <div class="container">
    <p class="section-tag" style="color:#f59e0b;text-align:center;">Reservations</p>
    <h2 class="section-title" style="text-align:center;margin-bottom:2rem;">Book your table</h2>
    <div class="reservation-form">
      <form onsubmit="event.preventDefault();alert('Table reserved! We will confirm via WhatsApp.');">
        <div class="form-row">
          <div class="form-group"><label>Your Name</label><input type="text" placeholder="Full Name" required/></div>
          <div class="form-group"><label>Phone</label><input type="tel" placeholder="+91 98765 43210" required/></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Date</label><input type="date" required/></div>
          <div class="form-group"><label>Time</label><input type="time" required/></div>
        </div>
        <div class="form-group" style="margin-bottom:1.5rem;"><label>Guests</label><select><option>1 Person</option><option>2 People</option><option>3-4 People</option><option>5-6 People</option><option>7+ People</option></select></div>
        <button type="submit" class="btn" style="width:100%;background:#f59e0b;color:#0c0902;font-size:1rem;justify-content:center;">Confirm Reservation</button>
      </form>
    </div>
  </div>
</section>
<footer style="background:#050301;"><div class="container"><p>© ${new Date().getFullYear()} ${title}. Open daily 12pm – 11pm | 📞 +91 98765 43210</p></div></footer>
<script>
document.querySelectorAll('.menu-tab').forEach(tab=>{tab.addEventListener('click',function(){document.querySelectorAll('.menu-tab').forEach(t=>t.classList.remove('active'));this.classList.add('active');});});
</script>
</body>
</html>`;
}

// ─── FITNESS ─────────────────────────────────────────────────────────────────────
function generateFitness(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title} — Fitness</title>
<style>
${BASE_STYLES}
body{background:#07070a;}
.hero{min-height:100vh;display:flex;align-items:center;padding-top:5rem;background:radial-gradient(ellipse 60% 50% at 30% 50%,rgba(239,68,68,0.12),transparent);}
.hero h1{font-size:clamp(2.5rem,6vw,4.5rem);font-weight:900;line-height:1.05;margin-bottom:1.25rem;}
.hero h1 span{background:linear-gradient(135deg,#ef4444,#f97316);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero p{color:#94a3b8;font-size:1.1rem;margin-bottom:2rem;}
.stats{display:flex;gap:2.5rem;margin-top:2.5rem;flex-wrap:wrap;}
.stat .num{font-size:2rem;font-weight:900;color:#ef4444;}
.stat .label{font-size:0.8rem;color:#64748b;text-transform:uppercase;letter-spacing:0.08em;}
.classes-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.25rem;}
.class-card{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:1rem;overflow:hidden;}
.class-banner{height:140px;display:flex;align-items:center;justify-content:center;font-size:3.5rem;}
.class-info{padding:1.25rem;}
.class-info h3{font-weight:700;margin-bottom:0.4rem;}
.class-info p{color:#64748b;font-size:0.85rem;margin-bottom:0.75rem;}
.class-meta{display:flex;gap:1rem;font-size:0.75rem;color:#94a3b8;}
.trainers-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1.25rem;}
.trainer-card{text-align:center;padding:2rem 1.25rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:1rem;}
.trainer-avatar{width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#ef4444,#f97316);margin:0 auto 1rem;display:flex;align-items:center;justify-content:center;font-size:2rem;}
.trainer-card h3{font-weight:700;margin-bottom:0.25rem;}
.trainer-card p{color:#64748b;font-size:0.8rem;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo" style="background:linear-gradient(135deg,#ef4444,#f97316);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${title}</span>
    <ul>
      <li><a href="#classes">Classes</a></li>
      <li><a href="#trainers">Trainers</a></li>
      <li><a href="#pricing">Pricing</a></li>
    </ul>
    <a href="#" class="btn" style="background:linear-gradient(135deg,#ef4444,#f97316);color:#fff;">Join Now</a>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <div style="max-width:580px;">
      <p style="color:#ef4444;font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">Transform Your Body</p>
      <h1>Build the body<br/>you <span>deserve</span></h1>
      <p>World-class trainers, cutting-edge equipment, and a community that pushes you to your limits.</p>
      <div style="display:flex;gap:1rem;flex-wrap:wrap;">
        <a href="#" class="btn" style="background:linear-gradient(135deg,#ef4444,#f97316);color:#fff;">Start Free Trial</a>
        <a href="#classes" class="btn btn-outline">View Classes</a>
      </div>
      <div class="stats">
        <div class="stat"><div class="num">500+</div><div class="label">Members</div></div>
        <div class="stat"><div class="num">20+</div><div class="label">Classes</div></div>
        <div class="stat"><div class="num">15+</div><div class="label">Trainers</div></div>
      </div>
    </div>
  </div>
</section>
<section id="classes" style="background:#050508;">
  <div class="container">
    <p class="section-tag" style="color:#ef4444;">Our Classes</p>
    <h2 class="section-title" style="margin-bottom:2.5rem;">Find your perfect workout</h2>
    <div class="classes-grid">
      <div class="class-card"><div class="class-banner" style="background:linear-gradient(135deg,#1a0505,#2a0a0a);">🥊</div><div class="class-info"><h3>Boxing</h3><p>High-intensity boxing sessions for strength and cardio.</p><div class="class-meta"><span>⏱ 60 min</span><span>🔥 High</span></div></div></div>
      <div class="class-card"><div class="class-banner" style="background:linear-gradient(135deg,#051a0a,#0a2a15);">🧘</div><div class="class-info"><h3>Yoga Flow</h3><p>Restore balance and flexibility with guided yoga sessions.</p><div class="class-meta"><span>⏱ 45 min</span><span>🌿 Low</span></div></div></div>
      <div class="class-card"><div class="class-banner" style="background:linear-gradient(135deg,#1a0f05,#2a1a0a);">🏋️</div><div class="class-info"><h3>Strength Training</h3><p>Build muscle and power with our expert-led lifting program.</p><div class="class-meta"><span>⏱ 60 min</span><span>💪 Medium</span></div></div></div>
    </div>
  </div>
</section>
<section id="trainers">
  <div class="container">
    <p class="section-tag" style="color:#ef4444;">Expert Team</p>
    <h2 class="section-title" style="margin-bottom:2.5rem;">Train with the best</h2>
    <div class="trainers-grid">
      <div class="trainer-card"><div class="trainer-avatar">👨‍🏋️</div><h3>Rohit Singh</h3><p>Strength & Conditioning</p></div>
      <div class="trainer-card"><div class="trainer-avatar">👩‍🏋️</div><h3>Priya Nair</h3><p>Yoga & Mindfulness</p></div>
      <div class="trainer-card"><div class="trainer-avatar">🥊</div><h3>Arjun Mehta</h3><p>Boxing & MMA</p></div>
    </div>
  </div>
</section>
<footer><div class="container"><p>© ${new Date().getFullYear()} ${title}. Your transformation starts today. 💪</p></div></footer>
</body>
</html>`;
}

// ─── AGENCY ──────────────────────────────────────────────────────────────────────
function generateAgency(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title}</title>
<style>
${BASE_STYLES}
.hero{min-height:100vh;display:flex;align-items:center;padding-top:5rem;background:radial-gradient(ellipse 80% 50% at 50% -10%,rgba(168,85,247,0.12),transparent);}
.hero h1{font-size:clamp(2.5rem,6vw,4.8rem);font-weight:900;line-height:1.05;margin-bottom:1.25rem;}
.hero h1 span{background:linear-gradient(135deg,#a855f7,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero p{color:#94a3b8;font-size:1.1rem;margin-bottom:2rem;max-width:520px;}
.services-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.5rem;}
.service-card{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:1rem;padding:2rem;transition:all 0.25s;}
.service-card:hover{border-color:rgba(168,85,247,0.4);transform:translateY(-3px);}
.service-icon{font-size:2.5rem;margin-bottom:1rem;}
.service-card h3{font-weight:700;margin-bottom:0.5rem;}
.service-card p{color:#64748b;font-size:0.875rem;line-height:1.6;}
.testimonials-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.25rem;}
.testimonial-card{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:1rem;padding:1.75rem;}
.stars{color:#a855f7;font-size:1.1rem;margin-bottom:1rem;}
.testimonial-card p{color:#94a3b8;font-size:0.875rem;font-style:italic;margin-bottom:1rem;}
.author{display:flex;align-items:center;gap:0.75rem;}
.author-avatar{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#a855f7,#ec4899);display:flex;align-items:center;justify-content:center;font-weight:700;}
.author-info h4{font-weight:700;font-size:0.875rem;}
.author-info span{color:#64748b;font-size:0.75rem;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo" style="background:linear-gradient(135deg,#a855f7,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${title}</span>
    <ul>
      <li><a href="#services">Services</a></li>
      <li><a href="#testimonials">Work</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <a href="#contact" class="btn" style="background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;">Let's Talk</a>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <div style="max-width:620px;">
      <p style="color:#a855f7;font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">Award-Winning Agency</p>
      <h1>We craft brands that <span>make an impact</span></h1>
      <p>Strategy, design, and development — we build digital experiences that convert visitors into loyal customers.</p>
      <div style="display:flex;gap:1rem;flex-wrap:wrap;">
        <a href="#services" class="btn" style="background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;">Our Services</a>
        <a href="#testimonials" class="btn btn-outline">View Work</a>
      </div>
    </div>
  </div>
</section>
<section id="services" style="background:#050508;">
  <div class="container">
    <p class="section-tag" style="color:#a855f7;text-align:center;">What We Do</p>
    <h2 class="section-title" style="text-align:center;margin:0 auto 2.5rem;">End-to-end creative solutions</h2>
    <div class="services-grid">
      <div class="service-card"><div class="service-icon">🎨</div><h3>Brand Identity</h3><p>Logo, typography, color systems and brand guidelines that make you unforgettable.</p></div>
      <div class="service-card"><div class="service-icon">💻</div><h3>Web Development</h3><p>Fast, accessible, and beautiful websites built with modern technology.</p></div>
      <div class="service-card"><div class="service-icon">📱</div><h3>Mobile Apps</h3><p>Native and cross-platform apps that delight users on every device.</p></div>
      <div class="service-card"><div class="service-icon">📊</div><h3>Digital Marketing</h3><p>SEO, social, and paid campaigns that drive real results and ROI.</p></div>
    </div>
  </div>
</section>
<section id="testimonials">
  <div class="container">
    <p class="section-tag" style="color:#a855f7;">Client Love</p>
    <h2 class="section-title" style="margin-bottom:2.5rem;">What our clients say</h2>
    <div class="testimonials-grid">
      <div class="testimonial-card"><div class="stars">★★★★★</div><p>"${title} completely transformed our brand. Revenue increased 40% in the first quarter after the redesign."</p><div class="author"><div class="author-avatar">R</div><div class="author-info"><h4>Rahul Mehta</h4><span>CEO, TechStartup</span></div></div></div>
      <div class="testimonial-card"><div class="stars">★★★★★</div><p>"The team delivered beyond expectations. Our new website is stunning and converts 3x better."</p><div class="author"><div class="author-avatar">S</div><div class="author-info"><h4>Sneha Kapoor</h4><span>Founder, StyleBrand</span></div></div></div>
      <div class="testimonial-card"><div class="stars">★★★★★</div><p>"Professional, creative, and fast. Exactly what we needed for our product launch."</p><div class="author"><div class="author-avatar">A</div><div class="author-info"><h4>Arjun Das</h4><span>Product Manager</span></div></div></div>
    </div>
  </div>
</section>
<section id="contact" style="background:#050508;">
  <div class="container" style="text-align:center;">
    <p class="section-tag" style="color:#a855f7;">Get In Touch</p>
    <h2 class="section-title">Ready to build something great?</h2>
    <p class="section-desc" style="margin:0 auto 2rem;">Tell us about your project and we'll get back within 24 hours.</p>
    <form style="max-width:480px;margin:0 auto;display:flex;flex-direction:column;gap:1rem;" onsubmit="event.preventDefault();alert('Message sent! We will contact you soon.');">
      <input type="text" placeholder="Your Name" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:0.5rem;padding:0.7rem 1rem;color:#e8e8f0;outline:none;" required/>
      <input type="email" placeholder="Email Address" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:0.5rem;padding:0.7rem 1rem;color:#e8e8f0;outline:none;" required/>
      <textarea placeholder="Tell us about your project..." rows="4" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:0.5rem;padding:0.7rem 1rem;color:#e8e8f0;outline:none;resize:vertical;"></textarea>
      <button type="submit" class="btn" style="background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;justify-content:center;">Send Message →</button>
    </form>
  </div>
</section>
<footer><div class="container"><p>© ${new Date().getFullYear()} ${title}. Creating impact through design.</p></div></footer>
</body>
</html>`;
}

// ─── ANIME ───────────────────────────────────────────────────────────────────────
function generateAnime(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title}</title>
<style>
${BASE_STYLES}
body{background:#08050f;}
.hero{min-height:100vh;display:flex;align-items:center;padding-top:5rem;background:radial-gradient(ellipse 80% 60% at 50% 0,rgba(139,92,246,0.18),transparent),radial-gradient(ellipse 40% 40% at 80% 60%,rgba(236,72,153,0.1),transparent);}
.hero h1{font-size:clamp(2.5rem,6vw,5rem);font-weight:900;line-height:1.05;margin-bottom:1.25rem;}
.hero h1 span{background:linear-gradient(135deg,#8b5cf6,#ec4899,#f59e0b);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero p{color:#94a3b8;font-size:1.1rem;margin-bottom:2rem;max-width:520px;}
.products-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1.5rem;}
.product-card{background:rgba(255,255,255,0.03);border:1px solid rgba(139,92,246,0.15);border-radius:1rem;overflow:hidden;transition:all 0.3s;cursor:pointer;}
.product-card:hover{border-color:rgba(139,92,246,0.5);transform:translateY(-5px);box-shadow:0 20px 40px rgba(139,92,246,0.15);}
.product-img{height:220px;display:flex;align-items:center;justify-content:center;font-size:5rem;background:linear-gradient(135deg,#1a0f2e,#0d0820);position:relative;overflow:hidden;}
.product-badge{position:absolute;top:0.75rem;right:0.75rem;background:linear-gradient(135deg,#ec4899,#8b5cf6);color:#fff;font-size:0.7rem;font-weight:700;padding:0.25rem 0.6rem;border-radius:1rem;}
.product-info{padding:1.25rem;}
.product-series{font-size:0.75rem;color:#8b5cf6;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.3rem;}
.product-name{font-weight:700;margin-bottom:0.5rem;}
.product-price{color:#ec4899;font-weight:800;font-size:1.15rem;margin-bottom:0.75rem;}
.add-btn{width:100%;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;border:none;padding:0.65rem;border-radius:0.5rem;font-weight:700;cursor:pointer;transition:opacity 0.2s;}
.add-btn:hover{opacity:0.85;}
/* Future Drops */
#future-drops{padding:2rem;background:linear-gradient(145deg,#1a1a2e,#16213e);border-radius:1rem;margin:2rem auto;max-width:1200px;}
.future-drops-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1.5rem;margin-top:1.5rem;}
.future-card{background:rgba(139,92,246,0.08);backdrop-filter:blur(4px);border-radius:1rem;padding:1rem;transition:transform 0.3s ease;border:1px solid rgba(139,92,246,0.2);}
.future-card:hover{transform:translateY(-5px);}
.future-card h3{font-size:1.1rem;margin:0.5rem 0;}
.countdown{font-family:monospace;font-size:1.1rem;background:#0f0f1a;display:inline-block;padding:0.3rem 0.8rem;border-radius:2rem;margin:0.5rem 0;color:#8b5cf6;}
.release-badge{color:#f59e0b;font-weight:bold;font-size:0.85rem;}
.notify-btn{background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;border:none;padding:0.5rem 1rem;border-radius:0.5rem;cursor:pointer;margin-top:0.5rem;font-weight:600;width:100%;}
.cart-float{position:fixed;bottom:2rem;right:2rem;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;border-radius:1rem;padding:0.75rem 1.25rem;font-weight:700;box-shadow:0 8px 24px rgba(139,92,246,0.4);cursor:pointer;z-index:200;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo" style="background:linear-gradient(135deg,#8b5cf6,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${title}</span>
    <ul>
      <li><a href="#shop">Shop</a></li>
      <li><a href="#future-drops">Upcoming</a></li>
      <li><a href="#">Wishlist</a></li>
    </ul>
    <a href="#" class="btn" style="background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;">🛒 Cart</a>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <div style="max-width:600px;">
      <p style="color:#8b5cf6;font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.15em;margin-bottom:1rem;">✨ New Collection Live</p>
      <h1>Your favorite<br/>anime <span>universe awaits</span></h1>
      <p>Premium figures, exclusive art prints, and limited-edition merchandise from the world's greatest anime series.</p>
      <div style="display:flex;gap:1rem;flex-wrap:wrap;">
        <a href="#shop" class="btn" style="background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;font-size:1rem;">Shop Now →</a>
        <a href="#future-drops" class="btn btn-outline" style="border-color:rgba(139,92,246,0.4);color:#8b5cf6;">🔮 Upcoming</a>
      </div>
    </div>
  </div>
</section>
<section id="shop">
  <div class="container">
    <p class="section-tag" style="color:#8b5cf6;">Premium Collection</p>
    <h2 class="section-title" style="margin-bottom:2.5rem;">Featured Merchandise</h2>
    <div class="products-grid">
      <div class="product-card"><div class="product-img">⚡<span class="product-badge">New</span></div><div class="product-info"><div class="product-series">Naruto</div><div class="product-name">Naruto Uzumaki Figure 1/8</div><div class="product-price">₹3,499</div><button class="add-btn">Add to Cart</button></div></div>
      <div class="product-card"><div class="product-img">🗡️<span class="product-badge">Limited</span></div><div class="product-info"><div class="product-series">Demon Slayer</div><div class="product-name">Tanjiro Premium Statue</div><div class="product-price">₹5,999</div><button class="add-btn">Add to Cart</button></div></div>
      <div class="product-card"><div class="product-img">🔵</div><div class="product-info"><div class="product-series">Attack on Titan</div><div class="product-name">Levi Ackerman Nendoroid</div><div class="product-price">₹2,799</div><button class="add-btn">Add to Cart</button></div></div>
      <div class="product-card"><div class="product-img">💜<span class="product-badge">Hot</span></div><div class="product-info"><div class="product-series">Jujutsu Kaisen</div><div class="product-name">Gojo Satoru Print Art</div><div class="product-price">₹999</div><button class="add-btn">Add to Cart</button></div></div>
    </div>
  </div>
</section>
<section id="future-drops" style="max-width:1100px;margin:0 auto;padding:0 1.5rem;">
  <h2 style="font-size:clamp(1.5rem,3vw,2rem);font-weight:900;margin-bottom:0.5rem;">🔮 Future Drops</h2>
  <p style="color:#94a3b8;margin-bottom:0;">Upcoming limited releases — be first to know!</p>
  <div class="future-drops-grid" id="futureDropsGrid"></div>
</section>
<footer style="margin-top:4rem;"><div class="container"><p>© ${new Date().getFullYear()} ${title}. Premium Anime Merchandise | COD Available | Free Shipping ₹999+</p></div></footer>
<div class="cart-float" id="cartFloat">🛒 0 items</div>
<script>
let cartCount=0;
document.querySelectorAll('.add-btn').forEach(btn=>{btn.addEventListener('click',function(){cartCount++;document.getElementById('cartFloat').textContent='🛒 '+cartCount+' item'+(cartCount!==1?'s':'');this.textContent='✓ Added!';this.style.background='linear-gradient(135deg,#22c55e,#16a34a)';setTimeout(()=>{this.textContent='Add to Cart';this.style.background='';},1500);});});
const futureDrops=[{title:"Jujutsu Kaisen - Gojo Satoru 1/7 Scale",releaseDate:"2026-06-15T00:00:00",image:"https://via.placeholder.com/300x200/1a0f2e/8b5cf6?text=Gojo"},{title:"Demon Slayer - Tengen Uzui DX Edition",releaseDate:"2026-07-01T00:00:00",image:"https://via.placeholder.com/300x200/1a0f2e/ec4899?text=Tengen"},{title:"One Piece - Gear 5 Luffy (Limited)",releaseDate:"2026-08-20T00:00:00",image:"https://via.placeholder.com/300x200/1a0f2e/f59e0b?text=Luffy+G5"}];
function renderFutureDrops(){const container=document.getElementById('futureDropsGrid');if(!container)return;container.innerHTML=futureDrops.map(item=>{const diff=new Date(item.releaseDate).getTime()-Date.now();let countdownText=diff>0?Math.floor(diff/86400000)+'d '+Math.floor((diff%86400000)/3600000)+'h':'Released!';return'<div class="future-card"><img src="'+item.image+'" alt="'+item.title+'" style="width:100%;border-radius:8px;"><h3>'+item.title+'</h3><div class="countdown">⏳ '+countdownText+'</div><div class="release-badge">📅 '+new Date(item.releaseDate).toDateString()+'</div><button class="notify-btn" data-title="'+item.title+'">🔔 Notify Me</button></div>';}).join('');document.querySelectorAll('.notify-btn').forEach(btn=>{btn.addEventListener('click',()=>{alert('You\'ll be notified when "'+btn.getAttribute('data-title')+'" drops!');});});}
renderFutureDrops();
</script>
</body>
</html>`;
}

// ─── LANDING (DEFAULT) ───────────────────────────────────────────────────────────
function generateLanding(title: string, _prompt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="google-site-verification" content="google8068f0bc73a5223e.html"/>
<title>${title}</title>
<style>
${BASE_STYLES}
.hero{min-height:100vh;display:flex;align-items:center;padding-top:5rem;background:radial-gradient(ellipse 80% 50% at 50% -10%,rgba(56,189,248,0.12),transparent);}
.hero h1{font-size:clamp(2.5rem,6vw,4.8rem);font-weight:900;line-height:1.05;margin-bottom:1.25rem;}
.hero h1 span{background:linear-gradient(135deg,#38bdf8,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero p{color:#94a3b8;font-size:1.1rem;margin-bottom:2.5rem;max-width:520px;}
.hero-btns{display:flex;gap:1rem;flex-wrap:wrap;}
.features-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.5rem;}
.feature-card{padding:1.75rem;border-radius:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);transition:all 0.25s;}
.feature-card:hover{border-color:rgba(56,189,248,0.3);transform:translateY(-3px);}
.feature-icon{font-size:2rem;margin-bottom:1rem;}
.feature-card h3{font-weight:700;margin-bottom:0.5rem;}
.feature-card p{color:#64748b;font-size:0.875rem;}
.cta-section{text-align:center;background:rgba(56,189,248,0.04);border:1px solid rgba(56,189,248,0.12);border-radius:1.5rem;padding:4rem 2rem;}
.cta-section h2{font-size:clamp(1.8rem,4vw,2.8rem);font-weight:800;margin-bottom:1rem;}
.cta-section p{color:#94a3b8;margin-bottom:2rem;}
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <span class="logo">${title}</span>
    <ul>
      <li><a href="#features">Features</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <a href="#contact" class="btn btn-primary">Get Started</a>
  </div>
</nav>
<section class="hero">
  <div class="container">
    <div style="max-width:600px;">
      <p style="color:#38bdf8;font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">Welcome</p>
      <h1>${title} — <span>built for you</span></h1>
      <p>A modern, powerful platform designed to help you achieve your goals faster and more efficiently.</p>
      <div class="hero-btns">
        <a href="#features" class="btn btn-primary">Explore Features</a>
        <a href="#contact" class="btn btn-outline">Learn More</a>
      </div>
    </div>
  </div>
</section>
<section id="features" style="background:#050508;">
  <div class="container">
    <p class="section-tag">Features</p>
    <h2 class="section-title" style="margin-bottom:2.5rem;">Everything you need</h2>
    <div class="features-grid">
      <div class="feature-card"><div class="feature-icon">⚡</div><h3>Lightning Fast</h3><p>Optimized for speed with sub-second load times across all devices.</p></div>
      <div class="feature-card"><div class="feature-icon">🔒</div><h3>Secure by Default</h3><p>Enterprise-grade security with end-to-end encryption and access controls.</p></div>
      <div class="feature-card"><div class="feature-icon">📱</div><h3>Mobile First</h3><p>Responsive design that looks perfect on every screen size.</p></div>
      <div class="feature-card"><div class="feature-icon">🤖</div><h3>AI Powered</h3><p>Smart automation and AI features that save you hours every week.</p></div>
      <div class="feature-card"><div class="feature-icon">🔌</div><h3>Easy Integration</h3><p>Connect with your favorite tools via our powerful API.</p></div>
      <div class="feature-card"><div class="feature-icon">📊</div><h3>Analytics</h3><p>Real-time insights and detailed reports to drive better decisions.</p></div>
    </div>
  </div>
</section>
<section id="contact">
  <div class="container">
    <div class="cta-section">
      <p class="section-tag">Get Started</p>
      <h2>Ready to transform your workflow?</h2>
      <p>Join thousands of users who have already made the switch.</p>
      <form style="display:flex;gap:0.75rem;max-width:420px;margin:0 auto;" onsubmit="event.preventDefault();alert('Thanks! We will be in touch soon.');">
        <input type="email" placeholder="Enter your email" style="flex:1;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:0.5rem;padding:0.65rem 1rem;color:#e8e8f0;outline:none;" required/>
        <button class="btn btn-primary" type="submit">Get Started</button>
      </form>
    </div>
  </div>
</section>
<footer><div class="container"><p>© ${new Date().getFullYear()} ${title}. All rights reserved.</p></div></footer>
</body>
</html>`;
}
