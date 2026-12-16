document.addEventListener('DOMContentLoaded', () => {
  // 1. Standardize top navbar links across project pages
  const topNav = document.querySelector('body > nav:first-of-type');
  if (topNav) {
    topNav.classList.add('quarto-navbar');
    const logo = topNav.querySelector('.nav-logo');
    if (logo) {
      logo.textContent = 'Chử Trần Phương Nam';
      logo.setAttribute('href', '../index.html');
    }
    const navLinks = topNav.querySelector('.nav-links');
    if (navLinks) {
      navLinks.innerHTML =
        '<li><a href="../index.html">Trang chủ</a></li>' +
        '<li><a href="../index.html#main">Dự án</a></li>' +
        '<li><a href="../research/ev-fleet-dispatch.html">Nghiên cứu</a></li>';
    }
    const backBtn = topNav.querySelector('.back-btn');
    if (backBtn) {
      backBtn.setAttribute('href', '../index.html');
      backBtn.innerHTML = '<span class="arrow">←</span> Trang chủ';
    }
  }

  // 2. Build Quarto-style floating LEFT TOC + move .detail-hero inside .content-col (like nrennie.rbind.io)
  const mainEl = document.querySelector('main.detail-container');
  const heroEl = document.querySelector('header.detail-hero');
  let tocWrapper = document.querySelector('.with-toc');

  if (!tocWrapper && mainEl) {
    const headings = Array.from(mainEl.querySelectorAll('h2'));
    tocWrapper = document.createElement('div');
    tocWrapper.className = 'with-toc';

    const tocCol = document.createElement('aside');
    tocCol.className = 'toc-col';
    const tocSticky = document.createElement('div');
    tocSticky.className = 'toc-sticky';
    const tocTitle = document.createElement('h4');
    tocTitle.textContent = 'Trong trang này';
    const tocList = document.createElement('ul');

    headings.forEach((h2, idx) => {
      if (!h2.id) h2.id = 'sec-' + (idx + 1);
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + h2.id;
      a.textContent = h2.textContent.trim();
      li.appendChild(a);
      tocList.appendChild(li);
    });

    tocSticky.appendChild(tocTitle);
    tocSticky.appendChild(tocList);
    tocCol.appendChild(tocSticky);

    const contentCol = document.createElement('div');
    contentCol.className = 'content-col';

    mainEl.parentNode.insertBefore(tocWrapper, mainEl);
    if (heroEl) contentCol.appendChild(heroEl);
    contentCol.appendChild(mainEl);
    tocWrapper.appendChild(tocCol);
    tocWrapper.appendChild(contentCol);
  } else if (tocWrapper) {
    let tocCol = tocWrapper.querySelector('.toc-col');
    const contentCol = tocWrapper.querySelector('.content-col');
    if (!tocCol && contentCol) {
      const headings = Array.from(contentCol.querySelectorAll('h2'));
      tocCol = document.createElement('aside');
      tocCol.className = 'toc-col';
      const tocSticky = document.createElement('div');
      tocSticky.className = 'toc-sticky';
      const tocTitle = document.createElement('h4');
      tocTitle.textContent = 'Trong trang này';
      const tocList = document.createElement('ul');

      headings.forEach((h2, idx) => {
        const sec = h2.closest('section[id]');
        let targetId = sec ? sec.id : h2.id;
        if (!targetId) {
          targetId = 'sec-' + (idx + 1);
          h2.id = targetId;
        }
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + targetId;
        a.textContent = h2.textContent.trim();
        li.appendChild(a);
        tocList.appendChild(li);
      });

      tocSticky.appendChild(tocTitle);
      tocSticky.appendChild(tocList);
      tocCol.appendChild(tocSticky);
      tocWrapper.insertBefore(tocCol, tocWrapper.firstChild);
    }
    if (heroEl && contentCol && !contentCol.contains(heroEl)) {
      contentCol.insertBefore(heroEl, contentCol.firstChild);
    }
    const tocTitle = tocWrapper.querySelector('.toc-sticky h4');
    if (tocTitle) tocTitle.textContent = 'Trong trang này';
  }

  // 3. Ensure Quarto categories + description appear cleanly in #title-block-header
  if (heroEl) {
    if (!heroEl.querySelector('.quarto-categories')) {
      const tagAttr = document.body.dataset.tags || '';
      const tags = tagAttr
        ? tagAttr.split(',').map((t) => t.trim()).filter(Boolean)
        : [];
      if (tags.length > 0) {
        const catDiv = document.createElement('div');
        catDiv.className = 'quarto-categories';
        tags.forEach((tag) => {
          const span = document.createElement('span');
          span.className = 'quarto-category';
          span.textContent = tag;
          catDiv.appendChild(span);
        });
        const h1 = heroEl.querySelector('h1');
        if (h1) h1.insertAdjacentElement('afterend', catDiv);
      }
    }
    if (!heroEl.querySelector('.description, .subtitle')) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && metaDesc.content) {
        const desc = document.createElement('p');
        desc.className = 'description';
        desc.textContent = metaDesc.content;
        heroEl.appendChild(desc);
      }
    }
  }

  // 4. Scroll-spy for left TOC links
  const tocLinks = Array.from(document.querySelectorAll('.toc-sticky a[href^="#"]'));
  if (tocLinks.length > 0) {
    const targets = tocLinks
      .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean);

    const onScroll = () => {
      let activeIdx = 0;
      const offset = 120;
      targets.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= offset) {
          activeIdx = i;
        }
      });
      tocLinks.forEach((a, i) => a.classList.toggle('active', i === activeIdx));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 5. Lightbox for project images (Quarto GLightbox style)
  const lightbox = document.createElement('div');
  lightbox.className = 'q-lightbox';
  lightbox.innerHTML = '<img alt="" /><div class="q-lightbox-caption"></div>';
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector('img');
  const lbCap = lightbox.querySelector('.q-lightbox-caption');

  document.querySelectorAll('.chart-figure img, .main-image-container img').forEach((img) => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      const fig = img.closest('figure, .chart-figure');
      const cap = fig ? fig.querySelector('figcaption, .chart-caption') : null;
      lbCap.textContent = cap ? cap.textContent.trim() : img.alt || '';
      lightbox.classList.add('open');
    });
  });

  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') lightbox.classList.remove('open');
  });
});
