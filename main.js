const projectDetailsData = {
  ipgroups: {
    category: "Backend & Enterprise",
    title: { tr: "IP Groups Yönetim Sistemi", en: "IP Groups Management System" },
    problem: {
      tr: "Kurum içi ağ cihazlarının, alt ağların ve IP bloklarının dağınık tablolar üzerinden takip edilmesi güvenlik ve yönetim karmaşasına yol açıyordu.",
      en: "Tracking internal network devices, subnets, and IP blocks across scattered spreadsheets caused security and operational overhead."
    },
    arch: {
      tr: "ASP.NET Core MVC ve C# kullanılarak Entity, DataAccess, Business ve UI katmanlarından oluşan N-Katmanlı mimari kurgulandı. PostgreSQL üzerinde ilişkisel şema EF Core Code-First ile oluşturuldu ve ASP.NET Core Identity ile rol bazlı yetkilendirme (RBAC) entegre edildi.",
      en: "Engineered an N-Tier architecture (Entity, DataAccess, Business, UI) using ASP.NET Core MVC and C#. Designed the relational schema on PostgreSQL via EF Core Code-First and integrated Role-Based Access Control (RBAC) using ASP.NET Core Identity."
    },
    tags: ["ASP.NET Core MVC", "C#", "PostgreSQL", "EF Core", "RBAC", "N-Tier"]
  },
  codebots: {
    category: "Full-Stack & Live",
    title: { tr: "CodeBots Bilişim Akademi Platformu", en: "CodeBots Informatics Academy Platform" },
    problem: {
      tr: "Akademinin eğitim programlarını tanıtacağı, dinamik içerik yönetebileceği ve öğrencilere dijital sertifika sunabileceği kurumsal bir web altyapısına ihtiyacı vardı.",
      en: "The academy needed a corporate web platform to showcase programs, manage dynamic content, and generate digital certificates for students."
    },
    arch: {
      tr: "Node.js ve Express.js ile REST tabanlı backend ve MySQL veritabanı bağlantısı kuruldu. Dinamik PDF sertifika oluşturma modülü eklendi; cPanel hosting, DNS, Let's Encrypt SSL ve Google Search Console teknik SEO ayarlarıyla canlıya alındı.",
      en: "Built a Node.js & Express.js backend connected to MySQL with a dynamic PDF certificate generator. Deployed to production with cPanel hosting, DNS, Let's Encrypt SSL, and Google Search Console technical SEO."
    },
    tags: ["Node.js", "Express.js", "MySQL", "PDF Generator", "cPanel", "SSL & SEO"]
  },
  scraper: {
    category: "Data Scraping & API",
    title: { tr: "Güzellik Merkezi Veri & Harita Platformu", en: "Beauty Center Data & Map Aggregator" },
    problem: {
      tr: "Farklı kaynaklardaki işletme konumları, iletişim bilgileri ve kullanıcı puanlarının tek bir sorgulanabilir veritabanında toplanması gerekiyordu.",
      en: "Business locations, contact details, and user ratings scattered across sources needed to be aggregated into a single queryable database."
    },
    arch: {
      tr: "Playwright otomasyonu ile dinamik sayfalardan veri kazıma (scraping) boru hattı oluşturuldu. Temizlenen ve yapılandırılan kayıtlar PostgreSQL veritabanına aktarılarak ASP.NET Core arayüzü üzerinden harita yönlendirmeleriyle sunuldu.",
      en: "Built an automated web scraping pipeline using Playwright to extract and normalize business records into PostgreSQL, served via an ASP.NET Core web interface with map routing."
    },
    tags: ["ASP.NET Core", "Playwright", "PostgreSQL", "Data Pipeline", "C#"]
  },
  devracer: {
    category: "WebRTC & Real-Time",
    title: { tr: "DevRacer — 1v1 Kod Yazma Yarışması", en: "DevRacer — 1v1 Code Typing Race" },
    problem: {
      tr: "Geliştiricilerin gerçek zamanlı olarak birbirleriyle kod yazma hızı yarıştırabileceği, ancak arka uç sunucu maliyeti gerektirmeyen hafif bir platform tasarlamak.",
      en: "Create a lightweight real-time multiplayer code-typing race platform for developers without incurring backend server hosting costs."
    },
    arch: {
      tr: "WebRTC protokolü ve PeerJS kütüphanesi kullanılarak tarayıcılar arası doğrudan eşler arası (P2P) veri kanalı kuruldu. Anlık WPM/doğruluk hesaplamaları ve skor geçmişi LocalStorage ile yönetildi.",
      en: "Established direct browser-to-browser peer-to-peer (P2P) data channels using WebRTC and PeerJS, managing live WPM/accuracy metrics and match history via LocalStorage."
    },
    tags: ["JavaScript", "PeerJS", "WebRTC", "LocalStorage", "Netlify"]
  },
  ecommerce: {
    category: "Frontend Architecture",
    title: { tr: "Modüler E-Ticaret Web Uygulaması", en: "Modular E-Commerce Web Application" },
    problem: {
      tr: "Harici bir framework kullanmadan saf JavaScript ile ölçeklenebilir, bileşen mantığında çalışan bir alışveriş deneyimi geliştirmek.",
      en: "Build a scalable, component-driven shopping experience in pure Vanilla JavaScript without heavy frontend frameworks."
    },
    arch: {
      tr: "ES6 modül yapısıyla ürün listeleme, dinamik sepet hesaplama, kupon/miktar güncelleme ve LocalStorage veri kalıcılığı mimarisi kuruldu; Glide.js ile akıcı vitrin geçişleri eklendi.",
      en: "Structured with ES6 modules handling product rendering, dynamic cart state, quantity updates, and LocalStorage persistence alongside Glide.js carousels."
    },
    tags: ["Modular JS", "HTML5", "CSS3", "Glide.js", "LocalStorage"]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const btnTr = document.getElementById('btn-tr');
  const btnEn = document.getElementById('btn-en');

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    btnTr.classList.toggle('active', lang === 'tr');
    btnEn.classList.toggle('active', lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    localStorage.setItem('portfolio_lang', lang);
  }

  btnTr.addEventListener('click', () => setLanguage('tr'));
  btnEn.addEventListener('click', () => setLanguage('en'));

  const savedLang = localStorage.getItem('portfolio_lang') || 'tr';
  setLanguage(savedLang);

  // Kategori Filtreleme
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Proje Mimari Detay Modalı
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      const data = projectDetailsData[projKey];
      const lang = localStorage.getItem('portfolio_lang') || 'tr';

      if (!data) return;

      document.getElementById('modal-category').textContent = data.category;
      document.getElementById('modal-title').textContent = data.title[lang];
      document.getElementById('modal-problem').textContent = data.problem[lang];
      document.getElementById('modal-arch').textContent = data.arch[lang];

      const tagsContainer = document.getElementById('modal-tags');
      tagsContainer.innerHTML = data.tags.map((t) => `<span class="tag tag-indigo">${t}</span>`).join('');

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  modalClose.addEventListener('click', () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });

  // Mail Kopyalama
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('esmanurhavinak@gmail.com');
      const currentLang = localStorage.getItem('portfolio_lang') || 'tr';
      copyBtn.textContent = translations[currentLang]["contact.copied"];
      setTimeout(() => {
        copyBtn.textContent = translations[currentLang]["contact.copyBtn"];
      }, 2000);
    });
  }
});