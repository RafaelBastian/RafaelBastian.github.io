/**
 * SMK BANGUN NUSA BANGSA - MODERN & FUTURISTIC OFFICIAL SCRIPT
 * Year: 2026 | Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. PRELOADER SIMULATION
     ========================================================================== */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderPercent = document.getElementById('preloaderPercent');

  let loadProgress = 0;
  const loadInterval = setInterval(() => {
    loadProgress += Math.floor(Math.random() * 20) + 10;
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(loadInterval);
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('fade-out');
          setTimeout(() => { preloader.style.display = 'none'; }, 600);
        }
      }, 300);
    }
    if (preloaderBar) preloaderBar.style.width = `${loadProgress}%`;
    if (preloaderPercent) preloaderPercent.textContent = `${loadProgress}%`;
  }, 60);

  /* ==========================================================================
     2. FUTURISTIC PARTICLE & GRID CANVAS
     ========================================================================== */
  const canvas = document.getElementById('techCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 18), 70);
    const mouse = { x: null, y: null, radius: 140 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.color = Math.random() > 0.5 ? 'rgba(0, 242, 254, ' : 'rgba(37, 99, 235, ';
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;

        // Mouse proximity interaction
        if (mouse.x && mouse.y) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= (dx / dist) * force * 3;
            this.y -= (dy / dist) * force * 3;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + '0.7)';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00f2fe';
        ctx.fill();
      }
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }
    initParticles();

    function connectParticles() {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      const maxDistance = 120;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = 1 - distance / maxDistance;
            ctx.strokeStyle = isDark
              ? `rgba(0, 242, 254, ${opacity * 0.2})`
              : `rgba(37, 99, 235, ${opacity * 0.15})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      connectParticles();
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  /* ==========================================================================
     3. THEME TOGGLE (DARK / LIGHT)
     ========================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('bnb_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('bnb_theme', newTheme);
      showToast(`Tema diganti ke mode ${newTheme === 'dark' ? 'Futuristic Dark' : 'Clean Modern Light'}`, 'info');
    });
  }

  /* ==========================================================================
     4. NAVBAR & SCROLL PROGRESS
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTop');
  const progressRing = document.querySelector('.progress-ring-circle');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');

  const circumference = 2 * Math.PI * 21; // r = 21
  if (progressRing) {
    progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
    progressRing.style.strokeDashoffset = circumference;
  }

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) : 0;

    // Top progress bar
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrollPercent * 100}%`;
    }

    // Sticky navbar effect
    if (navbar) {
      if (scrollTop > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Back to top button & circular progress
    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.add('show');
        if (progressRing) {
          const offset = circumference - scrollPercent * circumference;
          progressRing.style.strokeDashoffset = offset;
        }
      } else {
        backToTopBtn.classList.remove('show');
      }
    }

    // Active navigation highlighting
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     5. MOBILE DRAWER NAVIGATION
     ========================================================================== */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');

  function openDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (drawerOverlay) drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (drawerOverlay) drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  /* ==========================================================================
     6. TAB CONTROLLERS (VISI / MISI / NILAI)
     ========================================================================== */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanes.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetPane = document.getElementById(`pane-${targetTab}`);
      if (targetPane) targetPane.classList.add('active');
    });
  });

  /* ==========================================================================
     7. STATISTIK ANIMATED COUNTER (INTERSECTION OBSERVER)
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animatedStats) {
        animatedStats = true;
        statNumbers.forEach((counter) => {
          const target = parseInt(counter.getAttribute('data-target'), 10);
          const duration = 2000;
          const stepTime = 30;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.textContent = target;
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(current);
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('statistik');
  if (statsSection) statsObserver.observe(statsSection);

  /* ==========================================================================
     8. FASILITAS FILTER
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const fasilitasCards = document.querySelectorAll('.fasilitas-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');

      fasilitasCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ==========================================================================
     9. BERITA FILTER
     ========================================================================== */
  const newsFilterBtns = document.querySelectorAll('.filter-btn-news');
  const newsCards = document.querySelectorAll('.berita-card');

  newsFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      newsFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filterCat = btn.getAttribute('data-news-cat');

      newsCards.forEach((card) => {
        const category = card.getAttribute('data-news-cat');
        if (filterCat === 'all' || category === filterCat) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ==========================================================================
     10. GALERI FILTER
     ========================================================================== */
  const galleryFilterBtns = document.querySelectorAll('.filter-btn-gallery');
  const galleryItems = document.querySelectorAll('.galeri-item');

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filterCat = btn.getAttribute('data-gallery-filter');

      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (filterCat === 'all' || category === filterCat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ==========================================================================
     11. LIGHTBOX SYSTEM
     ========================================================================== */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryIndex = 0;
  let galleryElements = [];

  function collectLightboxTriggers() {
    galleryElements = Array.from(document.querySelectorAll('.btn-lightbox-trigger:not([style*="display: none"])'));
  }

  function openLightbox(index) {
    collectLightboxTriggers();
    if (galleryElements.length === 0) return;
    currentGalleryIndex = index;
    const trigger = galleryElements[currentGalleryIndex];
    const imgSrc = trigger.getAttribute('data-img');
    const imgCaption = trigger.getAttribute('data-caption');

    if (lightboxImg) lightboxImg.src = imgSrc;
    if (lightboxCaption) lightboxCaption.textContent = imgCaption || '';
    if (lightboxModal) lightboxModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (lightboxModal) lightboxModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function nextLightbox() {
    collectLightboxTriggers();
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryElements.length;
    openLightbox(currentGalleryIndex);
  }

  function prevLightbox() {
    collectLightboxTriggers();
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryElements.length) % galleryElements.length;
    openLightbox(currentGalleryIndex);
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.btn-lightbox-trigger');
    if (trigger) {
      collectLightboxTriggers();
      const idx = galleryElements.indexOf(trigger);
      openLightbox(idx !== -1 ? idx : 0);
    }
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', nextLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevLightbox);

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
  });

  /* ==========================================================================
     12. DATA DATABASE & MODAL HANDLERS
     ========================================================================== */

  // Data Detail Jurusan
  const majorData = {
    tkj: {
      tag: 'PROGRAM KEAHLIAN UNGGULAN',
      title: 'Teknik Komputer dan Jaringan (TKJ)',
      heroImg: 'images/logo-tkj.jpg',
      desc: 'Program keahlian TKJ SMK Bangun Nusa Bangsa dirancang khusus untuk menghasilkan tenaga ahli infrastruktur jaringan, cloud engineer, cyber security specialist, dan administrator server enterprise.',
      competencies: ['Instalasi & Manajemen Server Linux/Windows', 'Konfigurasi Jaringan Routing & Switching Cisco/Mikrotik', 'Cloud Computing Architecture (AWS & Google Cloud)', 'Cyber Security & Network Defense', 'Fiber Optic Splicing & FTTH Infrastructure', 'Troubleshooting Hardware & IoT Smart Systems'],
      facilities: 'Lab Komputer High-End Core i7 RTX, Lab Cisco Academy, Rack Server Dell PowerEdge, Fusion Splicer Fiber Optic.',
      certifications: ['MikroTik Certified Network Associate (MTCNA)', 'Cisco Certified Network Associate (CCNA)', 'Sertifikat Kompetensi BNSP KKNI Level II'],
      careers: ['Network Administrator', 'DevOps & Cloud Associate', 'Cyber Security Analyst Assistant', 'IT Technical Support Engineer', 'ISP Field Engineer']
    },
    tkr: {
      tag: 'PROGRAM KEAHLIAN UNGGULAN',
      title: 'Teknik Kendaraan Ringan (TKR)',
      heroImg: 'images/logo-tkr.jpg',
      desc: 'Program keahlian TKR mencetak teknisi otomotif profesional yang menguasai teknologi mesin kendaraan modern, sistem kelistrikan & AC, injeksi bahan bakar elektronik (EFI), diagnosis komputer scanner, hingga dasar kendaraan listrik (EV).',
      competencies: ['Perawatan & Perbaikan Mesin (Engine Overhaul)', 'Sistem Electronic Fuel Injection (EFI) & ECU Tuning', 'Sistem Rem ABS, EPS & Chassis Suspension', 'Diagnosis Scanner OBD-II Digital', 'Teknologi Kendaraan Listrik (Electric Vehicle Basics)', 'Air Conditioning (AC) Mobil & Kelistrikan Bodi'],
      facilities: 'Bengkel Standar Dealer Resmi, 4-Post & 2-Post Car Lift, Mesin Balancing & Wheel Alignment 3D, Unit Mobil Praktik EFI.',
      certifications: ['Sertifikasi Teknisi Dealer Resmi (Astra/Toyota)', 'Sertifikat Uji Kompetensi BNSP Otomotif'],
      careers: ['Automotive Diagnostic Master', 'Service Advisor Bengkel Resmi', 'Teknisi Mobil Listrik', 'Wirausaha Auto Care & Modification Center']
    },
    akl: {
      tag: 'PROGRAM KEAHLIAN UNGGULAN',
      title: 'Akuntansi dan Keuangan Lembaga (AKL)',
      heroImg: 'images/logo-akuntansi.jpg',
      desc: 'Program keahlian AKL membekali peserta didik dengan kecakapan akuntansi digital, audit perbankan, kepatuhan perpajakan modern (e-Faktur & e-SPT), penyusunan laporan keuangan otomatis, serta aplikasi fintech terkini.',
      competencies: ['Siklus Akuntansi Perusahaan Jasa, Dagang & Manufaktur', 'Komputer Akuntansi (Accurate, MYOB & Zahir)', 'Administrasi Perpajakan Digital & e-Faktur', 'Layanan Perbankan Syariah & Mini Bank POS', 'Pengolahan Data Keuangan Advanced Microsoft Excel', 'Financial Auditing & Budgeting Analysis'],
      facilities: 'Laboratorium Mini Bank Digital, Suite Software Accurate Enterprise, Komputer Akuntansi Terpadu, Mesin Hitung Uang Otomatis.',
      certifications: ['Sertifikasi Teknisi Akuntansi Junior BNSP', 'Accurate Certified Professional (ACP)', 'Sertifikat Brevet Pajak A & B'],
      careers: ['Junior Accountant & Bookkeeper', 'Staff Perpajakan Perusahaan', 'Customer Service & Teller Bank', 'Financial Auditor Assistant', 'Staff Administrasi Keuangan Publik']
    }
  };

  // Data Berita Lengkap
  const newsData = {
    '1': {
      tag: 'PPDB ONLINE 2026/2027',
      title: 'Pendaftaran Peserta Didik Baru (PPDB) TA 2026/2027 Gelombang 1 Resmi Dibuka',
      date: '18 Agustus 2026',
      author: 'Panitia PPDB BNB',
      img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=900&auto=format&fit=crop',
      content: `
        <p>SMK Bangun Nusa Bangsa secara resmi membuka Penerimaan Peserta Didik Baru (PPDB) untuk Tahun Ajaran 2026/2027 Gelombang 1. Pada periode ini, calon siswa berkesempatan mendapatkan potongan biaya pendidikan sebesar 25% serta kuota beasiswa jalur prestasi.</p>
        <h4>Jalur Pendaftaran yang Dibuka:</h4>
        <ul>
          <li><strong>Jalur Prestasi Akademik:</strong> Nilai rapor rata-rata minimal 85 atau peringkat 1-3 di SMP/MTs asal.</li>
          <li><strong>Jalur Prestasi Minat & Bakat:</strong> Juara kompetisi teknologi, robotika, olahraga, atau seni minimal tingkat kabupaten.</li>
          <li><strong>Jalur Reguler & Tes Minat Bakat:</strong> Seleksi umum berbasis CBT dan tes wawancara potensi kejuruan.</li>
        </ul>
        <p>Pendaftaran dapat dilakukan secara online melalui tombol <strong>PPDB Online</strong> di website ini atau datang langsung ke sekretariat panitia di Kampus SMK Bangun Nusa Bangsa setiap hari kerja.</p>
      `
    },
    '2': {
      tag: 'KEMITRAAN INDUSTRI',
      title: 'Penandatanganan MoU Kelas Industri Bersama Perusahaan Cloud & Otomotif Global',
      date: '14 Agustus 2026',
      author: 'Humas & Hubinmas',
      img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=900&auto=format&fit=crop',
      content: `
        <p>Dalam rangka merealisasikan program Link and Match 8+i dengan industri global, SMK Bangun Nusa Bangsa menandatangani nota kesepahaman (MoU) kemitraan strategis dengan beberapa korporasi terkemuka.</p>
        <p>Kerjasama ini mencakup pembukaan Kelas Industri khusus, penyelarasan kurikulum berbasis standar industri 4.0, pelatihan sertifikasi internasional bagi guru dan siswa, serta jaminan penempatan kerja (recruitment on campus) bagi lulusan terbaik.</p>
      `
    },
    '3': {
      tag: 'PRESTASI NASIONAL',
      title: 'Tim Robotika SMK Bangun Nusa Bangsa Sabet Medali Emas di Ajang Inovasi Nasional',
      date: '05 Agustus 2026',
      author: 'Pembina Ekskul Robotika',
      img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop',
      content: `
        <p>Kabar membanggakan datang dari Tim Robotika BNB Tech yang berhasil meraih Juara 1 (Medali Emas) pada Kompetisi Nasional Inovasi Teknologi Terapan 2026.</p>
        <p>Tim yang terdiri dari gabungan siswa jurusan TKJ dan TKR ini memamerkan prototipe "Smart IoT Agro-Automation", sistem kendali pertanian berbasis kecerdasan buatan dan micro-sensor yang mampu meningkatkan efisiensi air dan nutrisi tanaman hingga 40%.</p>
      `
    }
  };

  // Generic Modal Close Function
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.modal.open').forEach((m) => m.classList.remove('open'));
      document.body.style.overflow = '';
    });
  });

  // Open PPDB Modal
  document.querySelectorAll('.btn-open-ppdb').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ppdbModal = document.getElementById('ppdbModal');
      if (ppdbModal) {
        ppdbModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Open Profil Modal
  const btnProfilModal = document.getElementById('btnProfilModal');
  if (btnProfilModal) {
    btnProfilModal.addEventListener('click', () => {
      const profilModal = document.getElementById('profilModal');
      if (profilModal) {
        profilModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  }

  // Open Major Modal Detail
  document.querySelectorAll('.btn-open-major').forEach((btn) => {
    btn.addEventListener('click', () => {
      const majorId = btn.getAttribute('data-major-id');
      const data = majorData[majorId];
      if (!data) return;

      const majorModal = document.getElementById('majorDetailModal');
      const majorModalTag = document.getElementById('majorModalTag');
      const majorModalTitle = document.getElementById('majorModalTitle');
      const majorModalBody = document.getElementById('majorModalBody');

      if (majorModalTag) majorModalTag.textContent = data.tag;
      if (majorModalTitle) majorModalTitle.textContent = data.title;
      if (majorModalBody) {
        majorModalBody.innerHTML = `
          <div class="major-detail-content">
            <div class="major-hero-preview">
              <img src="${data.heroImg}" alt="${data.title}">
            </div>
            <h4><i class="fa-solid fa-circle-info text-cyan"></i> Gambaran Program</h4>
            <p>${data.desc}</p>
            
            <h4><i class="fa-solid fa-list-check text-cyan"></i> Kompetensi Keahlian yang Dipelajari</h4>
            <div class="curriculum-tags">
              ${data.competencies.map((c) => `<span class="curriculum-tag"><i class="fa-solid fa-check text-cyan"></i> ${c}</span>`).join('')}
            </div>

            <h4><i class="fa-solid fa-microchip text-cyan"></i> Laboratorium & Sarana Khusus</h4>
            <p>${data.facilities}</p>

            <h4><i class="fa-solid fa-certificate text-cyan"></i> Sertifikasi Profesi yang Didapat</h4>
            <ul class="mission-list" style="margin: 10px 0 16px;">
              ${data.certifications.map((cert) => `<li><i class="fa-solid fa-award text-cyan"></i> <span>${cert}</span></li>`).join('')}
            </ul>

            <h4><i class="fa-solid fa-briefcase text-cyan"></i> Peluang Karir Lulusan</h4>
            <div class="curriculum-tags">
              ${data.careers.map((job) => `<span class="curriculum-tag" style="background: rgba(37, 99, 235, 0.15); border-color: rgba(37, 99, 235, 0.3);"><i class="fa-solid fa-user-tie text-blue"></i> ${job}</span>`).join('')}
            </div>
          </div>
        `;
      }

      if (majorModal) {
        majorModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Open News Modal Detail
  document.querySelectorAll('.btn-read-news').forEach((btn) => {
    btn.addEventListener('click', () => {
      const newsId = btn.getAttribute('data-news-id');
      const data = newsData[newsId];
      if (!data) return;

      const newsModal = document.getElementById('newsReaderModal');
      const newsModalTag = document.getElementById('newsModalTag');
      const newsModalTitle = document.getElementById('newsModalTitle');
      const newsModalBody = document.getElementById('newsModalBody');

      if (newsModalTag) newsModalTag.textContent = data.tag;
      if (newsModalTitle) newsModalTitle.textContent = data.title;
      if (newsModalBody) {
        newsModalBody.innerHTML = `
          <div class="news-detail-content">
            <div class="major-hero-preview">
              <img src="${data.img}" alt="${data.title}">
            </div>
            <div class="berita-meta" style="margin-bottom: 16px;">
              <span><i class="fa-regular fa-calendar"></i> ${data.date}</span>
              <span><i class="fa-solid fa-user-pen"></i> Oleh: ${data.author}</span>
            </div>
            <div class="news-rich-text">
              ${data.content}
            </div>
          </div>
        `;
      }

      if (newsModal) {
        newsModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  /* ==========================================================================
     13. SEARCH MODAL & QUICK SEARCH SYSTEM
     ========================================================================== */
  const searchTriggerBtn = document.getElementById('searchTriggerBtn');
  const searchModal = document.getElementById('searchModal');
  const quickSearchInput = document.getElementById('quickSearchInput');
  const searchResultsList = document.getElementById('searchResultsList');

  const searchableIndex = [
    { title: 'Teknik Komputer & Jaringan (TKJ)', type: 'Jurusan', link: '#jurusan', action: 'major', id: 'tkj' },
    { title: 'Teknik Kendaraan Ringan (TKR)', type: 'Jurusan', link: '#jurusan', action: 'major', id: 'tkr' },
    { title: 'Akuntansi & Keuangan Lembaga (AKL)', type: 'Jurusan', link: '#jurusan', action: 'major', id: 'akl' },
    { title: 'Pendaftaran PPDB Online 2026/2027', type: 'PPDB', link: '#ppdb', action: 'ppdb' },
    { title: 'Beasiswa Prestasi & Keringanan Biaya', type: 'Info', link: '#ppdb', action: 'faq' },
    { title: 'Laboratorium Komputer & AI Center', type: 'Fasilitas', link: '#fasilitas' },
    { title: 'Bengkel Otomotif Car Lift', type: 'Fasilitas', link: '#fasilitas' },
    { title: 'Smart Digital Library', type: 'Fasilitas', link: '#fasilitas' },
    { title: 'Prestasi Juara 1 LKS Network System', type: 'Prestasi', link: '#prestasi' },
    { title: 'Bursa Kerja Khusus (BKK) & Mitra Industri', type: 'Profil', link: '#profil' },
    { title: 'Kontak & Peta Kampus SMK BNB', type: 'Kontak', link: '#kontak' }
  ];

  if (searchTriggerBtn && searchModal) {
    searchTriggerBtn.addEventListener('click', () => {
      searchModal.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => { if (quickSearchInput) quickSearchInput.focus(); }, 150);
    });
  }

  if (quickSearchInput && searchResultsList) {
    quickSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        searchResultsList.innerHTML = '<div class="search-hint">Ketik kata kunci untuk mencari halaman dan topik...</div>';
        return;
      }

      const matches = searchableIndex.filter((item) => item.title.toLowerCase().includes(q) || item.type.toLowerCase().includes(q));

      if (matches.length === 0) {
        searchResultsList.innerHTML = '<div class="search-hint">Tidak ada hasil yang sesuai. Coba kata kunci lain.</div>';
        return;
      }

      searchResultsList.innerHTML = matches.map((m) => `
        <a href="${m.link}" class="search-item-result" data-action="${m.action || ''}" data-id="${m.id || ''}">
          <div>
            <strong>${m.title}</strong>
            <span class="text-muted small" style="display:block;">Kategori: ${m.type}</span>
          </div>
          <i class="fa-solid fa-arrow-right text-cyan"></i>
        </a>
      `).join('');
    });

    searchResultsList.addEventListener('click', (e) => {
      const target = e.target.closest('.search-item-result');
      if (target) {
        if (searchModal) searchModal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ==========================================================================
     14. PPDB REGISTRATION FORM HANDLER
     ========================================================================== */
  const ppdbForm = document.getElementById('ppdbRegistrationForm');
  const ppdbSuccessBox = document.getElementById('ppdbSuccessBox');

  if (ppdbForm) {
    ppdbForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('ppdbFullName').value.trim();
      const nisn = document.getElementById('ppdbNisn').value.trim();
      const major = document.getElementById('ppdbMajorChoice1').value;

      if (!fullName || !nisn || !major) {
        showToast('Mohon lengkapi semua kolom bertanda bintang (*)', 'error');
        return;
      }

      const randomId = `BNB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date();
      const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' WIB';

      document.getElementById('resPpdbId').textContent = randomId;
      document.getElementById('resPpdbName').textContent = fullName;
      document.getElementById('resPpdbMajor').textContent = major;
      document.getElementById('resPpdbTime').textContent = dateStr;

      ppdbForm.style.display = 'none';
      if (ppdbSuccessBox) ppdbSuccessBox.style.display = 'block';

      showToast(`Pendaftaran Berhasil! Nomor Anda: ${randomId}`, 'success');
    });
  }

  /* ==========================================================================
     15. FAQ ACCORDION HANDLER
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        faqItems.forEach((i) => {
          i.classList.remove('active');
          i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  /* ==========================================================================
     16. CONTACT FORM & VALIDATION
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const phoneInput = document.getElementById('contactPhone');
      const msgInput = document.getElementById('contactMessage');

      const nameGroup = nameInput?.closest('.form-group');
      const emailGroup = emailInput?.closest('.form-group');
      const phoneGroup = phoneInput?.closest('.form-group');
      const msgGroup = msgInput?.closest('.form-group');

      // Clear previous error states
      [nameGroup, emailGroup, phoneGroup, msgGroup].forEach((g) => g?.classList.remove('has-error'));

      // Validate Name
      if (!nameInput?.value.trim()) {
        nameGroup?.classList.add('has-error');
        isValid = false;
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
        emailGroup?.classList.add('has-error');
        isValid = false;
      }

      // Validate Phone
      if (!phoneInput?.value.trim() || phoneInput.value.trim().length < 8) {
        phoneGroup?.classList.add('has-error');
        isValid = false;
      }

      // Validate Message
      if (!msgInput?.value.trim() || msgInput.value.trim().length < 10) {
        msgGroup?.classList.add('has-error');
        isValid = false;
      }

      if (!isValid) {
        showToast('Silakan periksa kembali isian formulir kontak Anda.', 'error');
        return;
      }

      const submitBtn = document.getElementById('contactSubmitBtn');
      const btnText = submitBtn?.querySelector('.btn-text');
      if (btnText) btnText.textContent = 'Mengirim Pesan...';

      setTimeout(() => {
        showToast('Pesan Anda berhasil dikirim! Tim kami akan membalas segera.', 'success');
        contactForm.reset();
        if (btnText) btnText.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Kirim Pesan Sekarang';
      }, 1000);
    });
  }

  /* ==========================================================================
     17. NEWSLETTER FORM
     ========================================================================== */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter-input');
      if (input && input.value.trim()) {
        showToast('Terima kasih! Email Anda telah terdaftar di buletin SMK BNB.', 'success');
        input.value = '';
      }
    });
  }

  /* ==========================================================================
     18. TOAST NOTIFICATION UTILITY
     ========================================================================== */
  function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconClass = 'fa-solid fa-circle-info';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check';
    if (type === 'error') iconClass = 'fa-solid fa-triangle-exclamation';

    toast.innerHTML = `
      <div class="toast-icon"><i class="${iconClass}"></i></div>
      <div class="toast-msg">
        <h5>${type === 'success' ? 'Berhasil' : type === 'error' ? 'Perhatian' : 'Informasi'}</h5>
        <p>${message}</p>
      </div>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-fade-out');
      setTimeout(() => { toast.remove(); }, 400);
    }, 3800);
  }

});
