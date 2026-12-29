/* ========== STROVEX DRIVE MAIN JS ========== */

// Navbar scroll state
const nav = document.querySelector('.nav');
const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
          menuBtn.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
              document.body.style.overflow = open ? 'hidden' : '';
                });
                  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
                      navLinks.classList.remove('open');
                          menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                              document.body.style.overflow = '';
                                }));
                                }

                                // Scroll reveal
                                const io = new IntersectionObserver(entries => {
                                  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
                                  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
                                  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

                                  // FAQ accordion
                                  document.querySelectorAll('.faq-q').forEach(q => {
                                    q.addEventListener('click', () => {
                                        const item = q.closest('.faq');
                                            const wasOpen = item.classList.contains('open');
                                                document.querySelectorAll('.faq').forEach(f => f.classList.remove('open'));
                                                    if (!wasOpen) item.classList.add('open');
                                                      });
                                                      });

                                                      // Hero speedometer count-up
                                                      function animateSpeedo(el, target, duration = 1600) {
                                                        if (!el) return;
                                                          const start = performance.now();
                                                            const from = 0;
                                                              const step = now => {
                                                                  const p = Math.min((now - start) / duration, 1);
                                                                      const eased = 1 - Math.pow(1 - p, 3);
                                                                          el.textContent = Math.round(from + (target - from) * eased);
                                                                              if (p < 1) requestAnimationFrame(step);
                                                                                };
                                                                                  requestAnimationFrame(step);
                                                                                  }
                                                                                  window.addEventListener('load', () => {
                                                                                    document.querySelectorAll('[data-count]').forEach(el => {
                                                                                        animateSpeedo(el, +el.dataset.count);
                                                                                          });
                                                                                          });

                                                                                          // Theme switcher (Studio)
                                                                                          document.querySelectorAll('.theme-tab').forEach(tab => {
                                                                                            tab.addEventListener('click', () => {
                                                                                                document.querySelectorAll('.theme-tab').forEach(t => t.classList.remove('active'));
                                                                                                    tab.classList.add('active');
                                                                                                        const preview = document.querySelector('.theme-preview');
                                                                                                            if (!preview) return;
                                                                                                                preview.classList.add('flip');
                                                                                                                    const theme = tab.dataset.theme;
                                                                                                                        setTimeout(() => {
                                                                                                                              preview.dataset.current = theme;
                                                                                                                                    document.documentElement.dataset.theme = theme;
                                                                                                                                          preview.classList.remove('flip');
                                                                                                                                              }, 220);
                                                                                                                                                });
                                                                                                                                                });

                                                                                                                                                // Day/Night toggle (Cockpit page)
                                                                                                                                                document.querySelectorAll('.toggle').forEach(t => {
                                                                                                                                                  t.addEventListener('click', () => {
                                                                                                                                                      t.classList.toggle('on');
                                                                                                                                                          document.documentElement.classList.toggle('day-mode');
                                                                                                                                                            });
                                                                                                                                                            });

                                                                                                                                                            // Early access placeholder
                                                                                                                                                            document.querySelectorAll('[data-early-access]').forEach(btn => {
                                                                                                                                                              btn.addEventListener('click', e => {
                                                                                                                                                                  e.preventDefault();
                                                                                                                                                                      alert('Early Access registration is not yet open.\n\nSTROVEX DRIVE is currently in development.\nPlease check back soon — official registration will launch with Phase 01.');
                                                                                                                                                                        });
                                                                                                                                                                        });

                                                                                                                                                                        // Smooth anchor
                                                                                                                                                                        document.querySelectorAll('a[href^="#"]').forEach(a => {
                                                                                                                                                                          a.addEventListener('click', e => {
                                                                                                                                                                              const id = a.getAttribute('href');
                                                                                                                                                                                  if (id === '#' || id.length < 2) return;
                                                                                                                                                                                      const target = document.querySelector(id);
                                                                                                                                                                                          if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
                                                                                                                                                                                            });
                                                                                                                                                                                            });

                                                                                                                                                                                            // Subtle parallax on hero glow
                                                                                                                                                                                            const glow1 = document.querySelector('.hero-glow.g1');
                                                                                                                                                                                            const glow2 = document.querySelector('.hero-glow.g2');
                                                                                                                                                                                            window.addEventListener('scroll', () => {
                                                                                                                                                                                              const y = window.scrollY;
                                                                                                                                                                                                if (glow1) glow1.style.transform = `translate(0, ${y * 0.15}px)`;
                                                                                                                                                                                                  if (glow2) glow2.style.transform = `translate(0, ${-y * 0.1}px)`;
                                                                                                                                                                                                  }, { passive: true });