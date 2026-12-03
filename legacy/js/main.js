// Boss Chinese — landing page interactions
(function () {
  // ---------- Nav: scroll state + mobile menu ----------
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('burger').addEventListener('click', () => nav.classList.toggle('open'));
  document.querySelectorAll('#navLinks a').forEach(a =>
    a.addEventListener('click', () => nav.classList.remove('open'))
  );

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 80 + 'ms';
    io.observe(el);
  });

  // ---------- Count-up stats ----------
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, t0 = performance.now(), dur = 1400;
      const step = t => {
        const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = v.toLocaleString('vi-VN') + (end >= 1000 && p === 1 ? '+' : '');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

  // ---------- Interactive tap-to-translate demo ----------
  const words = [
    { s: '我', t: '我', py: 'wǒ', type: 'Đại từ • HSK 1', mean: 'Tôi, mình, tớ', ex: '我是越南人。— Tôi là người Việt Nam.' },
    { s: '在', t: '在', py: 'zài', type: 'Giới từ • HSK 1', mean: 'Ở, tại (chỉ nơi chốn)', ex: '我在家。— Tôi ở nhà.' },
    { s: '高中', t: '高中', py: 'gāozhōng', type: 'Danh từ • HSK 3', mean: 'Trung học phổ thông (cấp 3)', ex: '我在高中学习。— Tôi học ở trường cấp 3.' },
    { s: '上学', t: '上學', py: 'shàngxué', type: 'Động từ • HSK 2', mean: 'Đi học, đến trường', ex: '他每天七点上学。— Mỗi ngày cậu ấy đi học lúc 7 giờ.' },
    { s: '的', t: '的', py: 'de', type: 'Trợ từ • HSK 1', mean: 'Trợ từ sở hữu / bổ nghĩa (“của”)', ex: '我的书。— Sách của tôi.' },
    { s: '一周', t: '一週', py: 'yì zhōu', type: 'Cụm danh từ • HSK 2', mean: 'Một tuần', ex: '一周有七天。— Một tuần có bảy ngày.' },
  ];

  const line = document.getElementById('demoLine');
  const card = document.getElementById('demoCard');
  const $ = id => document.getElementById(id);
  let trad = false, current = 2;

  function render() {
    line.innerHTML = '';
    words.forEach((w, i) => {
      const b = document.createElement('button');
      b.className = 'word' + (i === current ? ' active' : '');
      b.innerHTML = `<span class="w-py">${w.py}</span><span class="w-hz">${trad ? w.t : w.s}</span>`;
      b.addEventListener('click', () => select(i));
      line.appendChild(b);
    });
  }

  function select(i) {
    current = i;
    const w = words[i];
    $('dcHz').textContent = trad ? w.t : w.s;
    $('dcPy').textContent = w.py;
    $('dcType').textContent = w.type;
    $('dcMean').textContent = w.mean;
    const [zh, vi] = w.ex.split(/\s*—\s*/);
    $('dcEx').innerHTML = `<span class="zh">${zh}</span> — ${vi}`;
    card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
    line.querySelectorAll('.word').forEach((el, k) => el.classList.toggle('active', k === i));
  }

  $('tgPinyin').addEventListener('change', e => line.classList.toggle('hide-py', !e.target.checked));
  $('tgVi').addEventListener('change', e => $('demoVi').classList.toggle('hidden', !e.target.checked));
  $('tgTrad').addEventListener('change', e => { trad = e.target.checked; render(); select(current); });

  // Pronunciation via Web Speech API (if a Chinese voice is available)
  $('dcSpeak').addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(words[current].s);
    u.lang = 'zh-CN'; u.rate = 0.8;
    const v = speechSynthesis.getVoices().find(v => /zh/i.test(v.lang));
    if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  });

  render(); select(current);

  // ---------- Gallery arrows ----------
  const gallery = document.getElementById('gallery');
  const scrollBy = dir => gallery.scrollBy({ left: dir * 284, behavior: 'smooth' });
  document.getElementById('gPrev').addEventListener('click', () => scrollBy(-1));
  document.getElementById('gNext').addEventListener('click', () => scrollBy(1));
})();
