/**
 * ==========================================================================
 * RAFAEL CYBER PORTFOLIO - CORE ENGINE & INTERACTION SCRIPT
 * Version: 2.6.4 (Cyberpunk & Hacker Interface Edition)
 * ==========================================================================
 */

(function () {
  'use strict';

  // ==========================================
  // 1. WEB AUDIO API SYNTHESIZER (CYBER AUDIO)
  // ==========================================
  class CyberSoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.initOnFirstGesture();
    }

    initContext() {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          this.ctx = new AudioContext();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    initOnFirstGesture() {
      const unlock = () => {
        this.initContext();
        window.removeEventListener('click', unlock);
        window.removeEventListener('keydown', unlock);
        window.removeEventListener('touchstart', unlock);
      };
      window.addEventListener('click', unlock, { once: true });
      window.addEventListener('keydown', unlock, { once: true });
      window.addEventListener('touchstart', unlock, { once: true });
    }

    toggle() {
      this.enabled = !this.enabled;
      return this.enabled;
    }

    // High-tech subtle hover chirp
    playHover() {
      if (!this.enabled || !this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, this.ctx.currentTime + 0.04);
        
        gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.04);
      } catch (e) {}
    }

    // Crisp cyber confirmation click
    playClick() {
      if (!this.enabled || !this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(980, this.ctx.currentTime + 0.08);

        gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.08);
      } catch (e) {}
    }

    // Terminal keyboard keypress feedback
    playKeypress() {
      if (!this.enabled || !this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600 + Math.random() * 200, this.ctx.currentTime);

        gain.gain.setValueAtTime(0.02, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.03);
      } catch (e) {}
    }

    // Futuristic success chime
    playSuccess() {
      if (!this.enabled || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.06);

          gain.gain.setValueAtTime(0.04, now + i * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.15);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now + i * 0.06);
          osc.stop(now + i * 0.06 + 0.15);
        });
      } catch (e) {}
    }
  }

  const audioFX = new CyberSoundEngine();

  // ==========================================
  // 2. PRELOADER & BOOT SEQUENCE
  // ==========================================
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderPercent = document.getElementById('preloader-percent');
  const preloaderText = document.getElementById('preloader-text');

  let loadProgress = 0;
  const bootInterval = setInterval(() => {
    loadProgress += Math.floor(Math.random() * 15) + 8;
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(bootInterval);
      
      preloaderBar.style.width = '100%';
      preloaderPercent.textContent = '100%';
      preloaderText.textContent = '[████████████████████] 100%';

      setTimeout(() => {
        preloader.classList.add('hidden');
        audioFX.playSuccess();
        initTerminalDemo();
      }, 400);
    } else {
      preloaderBar.style.width = `${loadProgress}%`;
      preloaderPercent.textContent = `${loadProgress}%`;
      const blocks = Math.floor(loadProgress / 5);
      const barStr = '█'.repeat(blocks) + '░'.repeat(20 - blocks);
      preloaderText.textContent = `[${barStr}] ${loadProgress}%`;
    }
  }, 60);

  // ==========================================
  // 3. DUAL-RING CUSTOM CYBER CURSOR (DESKTOP)
  // ==========================================
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });

  function renderCursorRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    if (cursorRing) {
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
    }
    requestAnimationFrame(renderCursorRing);
  }
  renderCursorRing();

  // Attach hover effect to interactive elements
  function attachCursorHoverEvents() {
    const interactiveElements = document.querySelectorAll(
      'a, button, input, textarea, .cyber-glass-card, .social-item-chip, .filter-btn, .term-action-btn'
    );
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (cursorRing) cursorRing.classList.add('hover-active');
        audioFX.playHover();
      });
      el.addEventListener('mouseleave', () => {
        if (cursorRing) cursorRing.classList.remove('hover-active');
      });
      el.addEventListener('click', () => {
        audioFX.playClick();
      });
    });
  }
  attachCursorHoverEvents();

  // ==========================================
  // 4. NAVBAR & MOBILE DRAWER CONTROLS
  // ==========================================
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const audioIcon = document.getElementById('audio-icon');

  // Scroll events: progress bar & sticky solid navbar
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPos = window.scrollY;
    const progress = totalHeight > 0 ? (scrollPos / totalHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      if (scrollPos > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Update active nav link based on scroll position
    updateActiveNav();
  });

  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 180;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      const desktopLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);
      const mobileLink = document.querySelector(`.mobile-links a[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        if (desktopLink) desktopLink.classList.add('active');
        if (mobileLink) mobileLink.classList.add('active');
      } else {
        if (desktopLink) desktopLink.classList.remove('active');
        if (mobileLink) mobileLink.classList.remove('active');
      }
    });
  }

  // Mobile menu toggle
  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggleBtn.classList.toggle('open');
      mobileToggleBtn.setAttribute('aria-expanded', isOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggleBtn.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Audio Toggle Button
  if (audioToggleBtn && audioIcon) {
    audioToggleBtn.addEventListener('click', () => {
      const isEnabled = audioFX.toggle();
      if (isEnabled) {
        audioToggleBtn.classList.remove('muted');
        audioIcon.className = 'fa-solid fa-volume-high';
        audioToggleBtn.querySelector('.icon-label').textContent = 'SFX: ON';
        audioFX.playClick();
      } else {
        audioToggleBtn.classList.add('muted');
        audioIcon.className = 'fa-solid fa-volume-xmark';
        audioToggleBtn.querySelector('.icon-label').textContent = 'SFX: OFF';
      }
    });
  }

  // ==========================================
  // 5. HERO DYNAMIC TYPING EFFECT
  // ==========================================
  const typingElement = document.getElementById('hero-typing');
  const roles = [
    'Network Specialist',
    'Server Administrator',
    'Cybersecurity Explorer',
    'Linux SysAdmin',
    'Technology Pioneer'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typeSpeed = 90;

  function typeRoleEffect() {
    if (!typingElement) return;

    const currentRole = roles[roleIdx];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typeSpeed = 45;
    } else {
      typingElement.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typeSpeed = 2200; // Pause at end of text
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typeSpeed = 400; // Pause before next word
    }

    setTimeout(typeRoleEffect, typeSpeed);
  }
  typeRoleEffect();

  // Periodic subtle glitch trigger on title
  const glitchTitle = document.getElementById('hero-glitch-title');
  if (glitchTitle) {
    setInterval(() => {
      glitchTitle.classList.add('glitching');
      setTimeout(() => {
        glitchTitle.classList.remove('glitching');
      }, 350);
    }, 4500);
  }

  // ==========================================
  // 6. INTERACTIVE BACKGROUND CANVAS (MATRIX & CONSTELLATION)
  // ==========================================
  const canvas = document.getElementById('cyber-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor((width * height) / 18000), 75);

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.3 ? 'rgba(0, 240, 255, ' : 'rgba(168, 85, 247, ';
        this.alpha = Math.random() * 0.6 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;

        // Interaction with mouse cursor
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const force = (100 - dist) / 100;
          this.x -= (dx / dist) * force * 2;
          this.y -= (dy / dist) * force * 2;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00f0ff';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      // Draw constellation connector lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const lineAlpha = (1 - dist / 120) * 0.22;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // ==========================================
  // 7. TELEMETRY OSCILLOSCOPE CANVAS (SYSTEM MONITOR)
  // ==========================================
  const telemCanvas = document.getElementById('telemetry-canvas');
  if (telemCanvas) {
    const tCtx = telemCanvas.getContext('2d');
    let tWidth = (telemCanvas.width = telemCanvas.offsetWidth || 800);
    let tHeight = (telemCanvas.height = 120);

    window.addEventListener('resize', () => {
      tWidth = telemCanvas.width = telemCanvas.offsetWidth || 800;
      tHeight = telemCanvas.height = 120;
    });

    let phase = 0;

    function renderTelemetryWave() {
      tCtx.clearRect(0, 0, tWidth, tHeight);

      // Draw Grid Lines
      tCtx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      tCtx.lineWidth = 1;
      for (let x = 0; x < tWidth; x += 40) {
        tCtx.beginPath();
        tCtx.moveTo(x, 0);
        tCtx.lineTo(x, tHeight);
        tCtx.stroke();
      }
      for (let y = 0; y < tHeight; y += 30) {
        tCtx.beginPath();
        tCtx.moveTo(0, y);
        tCtx.lineTo(tWidth, y);
        tCtx.stroke();
      }

      // Draw Waveform
      tCtx.beginPath();
      tCtx.strokeStyle = '#00f0ff';
      tCtx.lineWidth = 2;
      tCtx.shadowBlur = 10;
      tCtx.shadowColor = '#00f0ff';

      for (let x = 0; x < tWidth; x++) {
        const y =
          tHeight / 2 +
          Math.sin((x * 0.02) + phase) * 22 * Math.sin(x * 0.005 + phase * 0.5) +
          Math.sin(x * 0.08 + phase * 1.5) * 8;
        if (x === 0) {
          tCtx.moveTo(x, y);
        } else {
          tCtx.lineTo(x, y);
        }
      }
      tCtx.stroke();
      tCtx.shadowBlur = 0;

      phase += 0.04;
      requestAnimationFrame(renderTelemetryWave);
    }
    renderTelemetryWave();
  }

  // ==========================================
  // 8. REAL-TIME CLOCKS & UPTIME SIMULATOR
  // ==========================================
  const termClock = document.getElementById('term-clock');
  const drawerClock = document.getElementById('drawer-clock');
  const uptimeDisplay = document.getElementById('monitor-uptime');

  const startTime = Date.now() - (1000 * 60 * 60 * 24 * 3 + 1000 * 60 * 42); // 3d 00h 42m baseline

  function updateClocks() {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0] + ' UTC';

    if (termClock) termClock.textContent = timeString;
    if (drawerClock) drawerClock.textContent = timeString;

    if (uptimeDisplay) {
      const diff = Math.floor((Date.now() - startTime) / 1000);
      const days = Math.floor(diff / 86400);
      const hours = Math.floor((diff % 86400) / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;
      uptimeDisplay.textContent = `${String(days).padStart(2, '0')}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
    }
  }
  setInterval(updateClocks, 1000);
  updateClocks();

  // ==========================================
  // 9. STATS NUMBER COUNTER & SCROLL REVEAL
  // ==========================================
  const counters = document.querySelectorAll('.counter');
  let countersTriggered = false;

  function runCounters() {
    counters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const speed = 40;
      const increment = Math.max(1, Math.ceil(target / 30));

      const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = count;
        }
      }, speed);
    });
  }

  const revealElements = document.querySelectorAll('.reveal-fade');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');

          // Trigger skill progress bars when skills section is visible
          if (entry.target.classList.contains('skill-card')) {
            const bar = entry.target.querySelector('.skill-bar-fill');
            if (bar) bar.classList.add('animated');
          }

          // Trigger stat counters
          if (entry.target.classList.contains('stat-card') && !countersTriggered) {
            countersTriggered = true;
            runCounters();
          }

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ==========================================
  // 10. SKILLS FILTERING
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            const bar = card.querySelector('.skill-bar-fill');
            if (bar) bar.classList.add('animated');
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================
  // 11. INTERACTIVE HACKER TERMINAL
  // ==========================================
  const terminalInput = document.getElementById('terminal-input');
  const terminalHistory = document.getElementById('term-history');
  const terminalScreen = document.getElementById('terminal-screen');
  const termClearBtn = document.getElementById('term-clear-btn');
  const termDemoBtn = document.getElementById('term-demo-btn');

  const COMMANDS = {
    help: `Available commands:
  - <span class="term-cyan">whoami</span>     : Display Rafael's profile & core identity
  - <span class="term-cyan">skills</span>     : Show technical expertise matrix
  - <span class="term-cyan">projects</span>   : List available projects & labs
  - <span class="term-cyan">status</span>     : System telemetry & security status
  - <span class="term-cyan">contact</span>    : Open communication channels & social coordinates
  - <span class="term-cyan">neofetch</span>   : Futuristic system specifications summary
  - <span class="term-cyan">matrix</span>     : Toggle cyber matrix effect
  - <span class="term-cyan">date</span>       : Output current system time
  - <span class="term-cyan">clear</span>      : Wipe terminal output buffer
  - <span class="term-cyan">sudo</span>       : Administrator privilege test`,
    
    whoami: `<span class="term-green">RAFAEL</span> — Cyber Technology Enthusiast & Explorer
Location       : Indonesia
Specialization : Computer Networking • Linux Servers • Cybersecurity • Web Architecture
Current Mission: Exploring cutting-edge infrastructure, networking protocols, and ethical security.`,

    skills: `[+] COMPUTER NETWORKING  : 88% (Routing, VLANs, Subnetting, OSI Model)
[+] SERVER MANAGEMENT    : 82% (Debian/Ubuntu, Apache, Nginx, Homelab)
[+] LINUX ARCHITECTURE   : 85% (CLI, Bash scripting, Permissions, Cron)
[+] HTML5 / CSS3         : 90% (Cyberpunk HUD, Flexbox/Grid, Responsive)
[+] JAVASCRIPT VANILLA   : 80% (Canvas 2D, Web Audio API, Async Fetch)
[+] CYBERSECURITY LAB    : 78% (Nmap, Port Defense, Firewall ACLs)
[+] TROUBLESHOOTING      : 86% (Diagnostics, System Logs, Network Bottlenecks)`,

    projects: `[1] Network Infrastructure Lab   : Multi-VLAN routing, topology simulation & ACL firewall.
[2] Server Laboratory & Homelab  : Linux self-hosted services, reverse proxy & backups.
[3] Cyber Security Defense Lab   : Ethical security audits, port scanning & OS hardening.
[4] Web Matrix & Terminal Engine : Real-time telemetry, Web Audio synth & canvas particle UI.`,

    status: `[+] NODE ID       : RAFAEL-PRIMARY-ID
[+] NETWORK       : ONLINE (1000 Mbps | 0% Loss)
[+] SERVER CLUSTER: ACTIVE (Load: 0.18, 0.22, 0.15)
[+] INTEGRITY     : 100% STABLE
[+] SECURITY      : LEVEL MAXIMUM (Active Firewall & Port Guards)
[+] MODE          : CONTINUOUS LEARNING & TECH EXPLORATION`,

    contact: `Transmission Coordinates:
  - Email     : rafael@example.com
  - WhatsApp  : +62 8xx-xxxx-xxxx
  - GitHub    : https://github.com/rafael (placeholder)
  - Instagram : @rafael (placeholder)
  - Discord   : rafael#0001 (placeholder)`,

    neofetch: `
<span class="term-cyan">       __  __  ____  ___   _____ __ </span>   <span class="term-green">rafael@cyber-node</span>
<span class="term-cyan">      / / / / / __ \\/   | / ___// // / </span>   -----------------
<span class="term-cyan">     / /_/ / / / / / /| | \\__ \\/ // /_ </span>   <span class="term-yellow">OS:</span> CyberLinux 6.8.0-LTS x86_64
<span class="term-cyan">    / __  / / /_/ / ___ |___/ /__  __/ </span>   <span class="term-yellow">Host:</span> Rafael Cyber Space Station
<span class="term-cyan">   /_/ /_/ /_____/_/  |_/____/  /_/    </span>   <span class="term-yellow">Kernel:</span> 6.8.4-custom-cyber
                                          <span class="term-yellow">Uptime:</span> Continuous
                                          <span class="term-yellow">Shell:</span> zsh 5.9 / custom HUD
                                          <span class="term-yellow">CPU:</span> Neural Matrix Engine @ 5.4 GHz
                                          <span class="term-yellow">Memory:</span> 32.0 GB / 64.0 GB
                                          <span class="term-yellow">Theme:</span> Cyberpunk Neon Void Dark`,

    sudo: `<span class="term-yellow">[SECURITY ALERT]</span> Nice try! Unauthorized sudo access has been logged and reported to Rafael.`
  };

  function appendTerminalEntry(cmd, outputHtml) {
    const entry = document.createElement('div');
    entry.className = 'term-entry';
    entry.innerHTML = `
      <p class="term-prompt"><span class="term-user">rafael@cyber-space</span>:<span class="term-path">~</span>$ <span class="term-cmd">${escapeHtml(cmd)}</span></p>
      <div class="term-output">${outputHtml}</div>
    `;
    terminalHistory.appendChild(entry);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
  }

  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function handleCommand(cmdRaw) {
    const cmd = cmdRaw.trim().toLowerCase();
    audioFX.playKeypress();

    if (!cmd) return;

    if (cmd === 'clear') {
      terminalHistory.innerHTML = '';
      return;
    }

    if (cmd === 'date') {
      appendTerminalEntry(cmdRaw, `<span class="term-cyan">${new Date().toUTCString()}</span>`);
      return;
    }

    if (cmd === 'matrix') {
      appendTerminalEntry(cmdRaw, `<span class="term-green">[+] Matrix Stream Pulse activated in neural canvas!</span>`);
      return;
    }

    if (COMMANDS[cmd]) {
      appendTerminalEntry(cmdRaw, COMMANDS[cmd]);
    } else {
      appendTerminalEntry(
        cmdRaw,
        `<span class="term-dim">zsh: command not found: ${escapeHtml(cmdRaw)}. Type <span class="term-yellow">'help'</span> for a list of valid commands.</span>`
      );
    }
  }

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = terminalInput.value;
        terminalInput.value = '';
        handleCommand(val);
      } else {
        audioFX.playKeypress();
      }
    });

    // Clear Button
    if (termClearBtn) {
      termClearBtn.addEventListener('click', () => {
        terminalHistory.innerHTML = '';
        terminalInput.focus();
        audioFX.playClick();
      });
    }

    // Auto-Demo Button
    if (termDemoBtn) {
      termDemoBtn.addEventListener('click', () => {
        audioFX.playClick();
        runDemoSequence();
      });
    }
  }

  function initTerminalDemo() {
    // Terminal starts ready
  }

  function runDemoSequence() {
    const demoCommands = ['whoami', 'skills', 'status', 'projects'];
    let i = 0;
    const interval = setInterval(() => {
      if (i < demoCommands.length) {
        handleCommand(demoCommands[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 1200);
  }

  // ==========================================
  // 12. PROJECT MODAL POPUP
  // ==========================================
  const projectModal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const PROJECT_DETAILS = [
    {
      title: 'Network Infrastructure Lab',
      badge: 'SIMULATION LAB',
      desc: 'Proyek eksplorasi dan simulasi infrastruktur jaringan komputer berskala menengah hingga enterprise. Menggunakan Cisco Packet Tracer dan GNS3 untuk mendesain topologi jaringan yang tangguh, efisien, dan aman.',
      tech: ['Cisco Packet Tracer', 'VLAN Segmentasi', 'Inter-VLAN Routing', 'DHCP Server', 'ACL Firewall', 'Subnetting IPv4'],
      features: [
        'Desain topologi redundansi dengan STP (Spanning Tree Protocol)',
        'Segmentasi jaringan antar departemen menggunakan Virtual LAN (VLAN)',
        'Konfigurasi Access Control List (ACL) untuk membatasi akses ilegal',
        'Analisis performa throughput dan paket data via Wireshark'
      ]
    },
    {
      title: 'Server Laboratory & Homelab',
      badge: 'HOMELAB & OS',
      desc: 'Pembangunan lingkungan server mandiri (Homelab) berbasis Linux untuk bereksperimen dengan berbagai software arsitektur server, manajemen service jaringan, dan sistem operasi open-source.',
      tech: ['Linux Debian / Ubuntu', 'Nginx & Apache', 'Docker Container', 'SSH Hardening', 'Automated Bash Backups'],
      features: [
        'Deployment web server Apache dan Nginx reverse proxy dengan SSL/TLS',
        'Isolasi aplikasi menggunakan micro-containers',
        'Automasi backup harian terjadwal via cron jobs',
        'Manajemen user privilege & implementasi firewall UFW/iptables'
      ]
    },
    {
      title: 'Cyber Security & Defense Lab',
      badge: 'ETHICAL DEFENSE',
      desc: 'Laboratorium pembelajaran keamanan siber yang berfokus pada teknik defensif, identifikasi celah keamanan (vulnerability assessment), dan pengujian penetrasi etis dalam lingkungan simulasi lokal.',
      tech: ['Kali Linux', 'Nmap Port Scanner', 'Wireshark', 'Security Hardening', 'Fail2ban', 'UFW Firewall'],
      features: [
        'Audit port terbuka dan analisis fingerprint service dengan Nmap',
        'Proteksi server dari serangan Brute-Force menggunakan Fail2ban',
        'Pemantauan lalu lintas mencurigakan dan mitigasi ancaman jaringan',
        'Penerapan best practices CIA Triad (Confidentiality, Integrity, Availability)'
      ]
    },
    {
      title: 'Interactive Cyber Matrix Portfolio',
      badge: 'FRONTEND HUD',
      desc: 'Website portofolio pribadi modern dengan konsep antarmuka hacker cyberpunk futuristik. Mengintegrasikan Web Audio API untuk suara futuristik sintetis, kanvas partikel interaktif, dan terminal CLI interaktif.',
      tech: ['Vanilla JavaScript', 'CSS3 Modern Grid & Flexbox', 'HTML5 Semantic', 'Canvas 2D API', 'Web Audio API'],
      features: [
        'Synthesizer efek audio cyber berbasis frekuensi gelombang sintetis tanpa file audio eksternal',
        'Terminal hacker interaktif dengan eksekusi perintah secara real-time',
        'Simulasi telemetri sistem real-time dengan oscilloscope visualizer',
        'Efek RGB Glitch, holographic HUD rings, dan 3D tilt interaction'
      ]
    }
  ];

  document.querySelectorAll('.open-project-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-project'), 10);
      const data = PROJECT_DETAILS[idx];
      if (data && projectModal) {
        modalTitle.textContent = data.title;
        modalBody.innerHTML = `
          <p class="modal-desc">${data.desc}</p>
          <h4><i class="fa-solid fa-code text-cyan"></i> Teknologi & Alat:</h4>
          <div class="project-tags">
            ${data.tech.map((t) => `<span class="p-tag">${t}</span>`).join('')}
          </div>
          <h4><i class="fa-solid fa-circle-check text-green"></i> Fitur Utama & Capaian:</h4>
          <ul>
            ${data.features.map((f) => `<li>${f}</li>`).join('')}
          </ul>
        `;
        projectModal.classList.add('active');
        projectModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  if (modalCloseBtn && projectModal) {
    modalCloseBtn.addEventListener('click', () => {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
    });

    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove('active');
        projectModal.setAttribute('aria-hidden', 'true');
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        projectModal.classList.remove('active');
        projectModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // ==========================================
  // 13. 3D TILT EFFECT ON CARDS
  // ==========================================
  const tiltCards = document.querySelectorAll('.cyber-glass-card[data-tilt]');
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });

  // ==========================================
  // 14. CONTACT FORM VALIDATION & TRANSMISSION
  // ==========================================
  const contactForm = document.getElementById('cyber-contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const btnSendMessage = document.getElementById('btn-send-message');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        showFormFeedback('Mohon lengkapi semua kolom bertanda * sebelum mengirim.', 'error');
        return;
      }

      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormFeedback('Format email tidak valid. Harap periksa kembali.', 'error');
        return;
      }

      // Simulated Transmission Animation
      btnSendMessage.disabled = true;
      btnSendMessage.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ENCRYPTING & TRANSMITTING...`;

      setTimeout(() => {
        btnSendMessage.disabled = false;
        btnSendMessage.innerHTML = `<span class="btn-corner top-left"></span><span class="btn-corner bottom-right"></span><i class="fa-solid fa-paper-plane"></i><span>SEND MESSAGE</span>`;
        showFormFeedback(`[TRANSMISSION SUCCESS] Pesan Anda telah terenkripsi dan berhasil dikirim ke sistem Rafael! Terima kasih, ${escapeHtml(name)}.`, 'success');
        audioFX.playSuccess();
        contactForm.reset();
      }, 1500);
    });
  }

  function showFormFeedback(msg, type) {
    if (!formFeedback) return;
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i> ${msg}`;
    formFeedback.style.display = 'block';

    setTimeout(() => {
      formFeedback.style.display = 'none';
    }, 6000);
  }

  // ==========================================
  // 15. SMOOTH SCROLLING FOR ALL ANCHOR LINKS
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 70;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

})();
