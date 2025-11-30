const app = document.getElementById('app');

const blogPosts = [
  { title: "A Beautiful Evening at Tannirbhavi Beach", content: "Tannirbhavi Beach is known for its golden sand and calm waves.", author: "Prajwal", date: "2025-01-10" },
  { title: "Exploring Kadri Temple", content: "Kadri Temple is one of the oldest temples in Mangalore with rich history.", author: "Rohit", date: "2025-01-15" }
];

const destinations = [
  { id: 'tannirbhavi', name: "Tannirbhavi Beach", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoSxpWwO_0usCIq4jfz9sG8jf__LXdhmjY5w&s", desc: "Famous for sunset views." },
  { id: 'panambur', name: "Panambur Beach",     img: "https://mangaloreheritage.com/wp-content/uploads/2020/03/panambur-beach3.jpg",    desc: "Popular for water sports." },
  { id: 'pilikula',  name: "Pilikula Park",     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBPQx1RhM1Vz_9WP7notAy9y74kzS48LiJGQ&s", desc: "Nature park with zoo and lake." }
];

const guides = [
  { name: "Ravi Shetty", skill: "Temple & Culture Expert" },
  { name: "Divya Menezes", skill: "Beach & Food Guide" },
  { name: "John D'Souza", skill: "City Tour Specialist" }
];

function showSmall(src){
  let box = document.getElementById('preview-box');
  if (!box) {
    box = document.createElement('div');
    box.id = 'preview-box';
    box.style = 'position:fixed;right:18px;bottom:18px;border-radius:8px;background:white;padding:8px;box-shadow:0 6px 18px rgba(0,0,0,0.12);z-index:999;';
    const img = document.createElement('img');
    img.id = 'preview-img';
    img.style = 'width:160px;height:100px;object-fit:cover;border-radius:6px;display:block';
    const close = document.createElement('button');
    close.textContent = 'Close';
    close.style = 'display:block;margin-top:8px;padding:6px;border:none;background:#0f766e;color:white;border-radius:6px;cursor:pointer';
    close.onclick = () => box.style.display = 'none';
    box.appendChild(img);
    box.appendChild(close);
    document.body.appendChild(box);
  }
  document.getElementById('preview-img').src = src;
  box.style.display = 'block';
}
window.showSmall = showSmall; 

const pages = {
  home: `
    <div class="card">
      <h2>Welcome to Namma Kudla</h2>
      <p>Mangalore (Kudla) — beaches, temples, culture and food. Use the nav to explore.</p>
    </div>
  `,

  blog: `
    <div class="card">
      <h2>Travel Blogs</h2>
      ${blogPosts.map(b => `
        <div class="card">
          <h3>${escapeHtml(b.title)}</h3>
          <p>${escapeHtml(b.content)}</p>
          <small><b>${escapeHtml(b.author)}</b> | ${escapeHtml(b.date)}</small>
        </div>
      `).join('')}
    </div>
  `,

  destinations: `
    <div class="card">
      <h2>Top Destinations</h2>
      <p>Click any image to view a small preview.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:12px">
        ${destinations.map(d => `
          <div class="card" style="text-align:center">
            <h3>${escapeHtml(d.name)}</h3>
            <img src="${d.img}" alt="${escapeHtml(d.name)}" style="width:100%;height:120px;object-fit:cover;border-radius:8px;cursor:pointer" onclick="showSmall(this.src)" />
            <p class="meta">${escapeHtml(d.desc)}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  guides: `
    <div class="card">
      <h2>Guides</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:12px">
        ${guides.map(g => `
          <div class="card">
            <h3>${escapeHtml(g.name)}</h3>
            <p class="meta">${escapeHtml(g.skill)}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  contact: `
    <div class="card">
      <h2>Contact Us</h2>
      <p>Send your questions or suggestions (demo only — form doesn't send emails).</p>
      <form id="contact-form" class="contact-form" style="display:flex;flex-direction:column;gap:8px">
        <input name="name" placeholder="Your name" required style="padding:8px;border-radius:6px;border:1px solid #e6e9ee" />
        <input name="email" type="email" placeholder="Your email" required style="padding:8px;border-radius:6px;border:1px solid #e6e9ee" />
        <textarea name="message" placeholder="Message" required style="padding:8px;border-radius:6px;border:1px solid #e6e9ee"></textarea>
        <button type="submit" style="padding:8px;border-radius:8px;background:teal;color:white;border:none;cursor:pointer">Send Message</button>
      </form>
    </div>
  `,

  dashboard: `
    <div class="card">
      <h2>Dashboard</h2>
      <p><b>Total Blog Posts:</b> ${blogPosts.length}</p>
      <p><b>Total Destinations:</b> ${destinations.length}</p>
      <p><b>Total Guides:</b> ${guides.length}</p>
    </div>
  `
};

function escapeHtml(s){
  return (''+s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function loadPage(){
  const page = (location.hash.replace('#','') || 'home');
  app.innerHTML = pages[page] || '<div class="card"><h2>Page Not Found</h2></div>';

  const cf = document.getElementById('contact-form');
  if (cf) {
    cf.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thanks — message received (demo).');
      cf.reset();
    });
  }
}

window.addEventListener('load', function(){
  if(!location.hash) location.hash = '#home';
  loadPage();
  window.addEventListener('hashchange', loadPage);
});
