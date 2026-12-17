(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const preloadImage = (src) => {
    if (!src) return;
    const img = new Image();
    img.src = src;
  };

  const collections = [
    {
      name: 'T-shirts',
      description: "Create T-shirts that reflect your brand's identity. Choose your preferred fabrics, colours and sizes, with complete flexibility in neckline shapes, sleeve lengths, prints and custom brand placements.",
      tags: ['Fabric Options', 'Custom Necklines', 'Sleeve Variations', 'Print & Branding'],
      angle: 'GROUP LINEUP / NECKLINE & SLEEVE STUDY',
      images: ['assets/runway-tee-01.webp?v=4'],
      alt: 'Five male models showcasing custom T-shirt necklines, sleeves, fabrics and prints'
    },
    {
      name: 'Track pants',
      description: 'From everyday essentials to contemporary athletic styles, develop track pants entirely around your requirements. Customise the fabric, colour, fit and waistband, with options for elastic, drawstrings, buttons, prints and personalised branding.',
      tags: ['Fabric Options', 'Custom Waistbands', 'Closure Details', 'Print & Branding'],
      angle: 'GROUP LINEUP / WAISTBAND & CLOSURE STUDY',
      images: ['assets/runway-trackpants.webp?v=4'],
      alt: 'Five male models showcasing custom track pant waistbands, closures, fabrics and prints'
    },
    {
      name: 'Joggers',
      description: 'Bring your jogger designs to life without limitations. Explore different fabrics, colours, sizes, fits and constructions, with complete flexibility to incorporate your preferred design details, prints and brand identity.',
      tags: ['Fabric Options', 'Custom Fits', 'Design Variations', 'Print & Branding'],
      angle: 'GROUP LINEUP / FIT & DESIGN STUDY',
      images: ['assets/runway-joggers.webp?v=4'],
      alt: 'Five male models showcasing custom jogger fits, pockets, cuffs and prints'
    },
    {
      name: 'Jackets',
      description: 'From contemporary two-way jacket styles and denim to entirely original constructions, we develop jackets around your creative direction. Choose your fabrics, colours, designs, detailing, prints and branding to create something distinctive for your collection.',
      tags: ['Multiple Constructions', 'Denim & More', 'Custom Designs', 'Print & Branding'],
      angle: 'GROUP LINEUP / CONSTRUCTION & DETAIL STUDY',
      images: ['assets/runway-jackets.webp?v=4'],
      alt: 'Five male models showcasing custom jacket constructions, denim styles, detailing and prints'
    },
    {
      name: 'Hoodies',
      description: 'Develop hoodies that go beyond standard designs. Choose from a wide range of fabrics, colours and sizes, and customise the overall design, detailing, prints and brand placements to match your collection.',
      tags: ['Fabric Options', 'Custom Designs', 'Colour Variations', 'Print & Branding'],
      angle: 'GROUP LINEUP / HOOD & DESIGN STUDY',
      images: ['assets/runway-hoodies.webp?v=4'],
      alt: 'Five male models showcasing custom hoodie designs, fabrics, colours and prints'
    }
  ];

  const processSteps = [
    { name: 'Brief', meta: '01 — BRIEF', caption: 'MATERIAL STUDY / TEXTURE & HAND FEEL', description: 'Every great garment begins with the right material. We align on the brief, fabric direction, colour and intended feel.', image: 'assets/process-brief.webp' },
    { name: 'Develop', meta: '02 — DEVELOP', caption: 'FABRIC / PATTERN / GARMENT DEVELOPMENT', description: 'Ideas take shape through design development, pattern work, fabric selection and construction decisions.', image: 'assets/process-develop.webp' },
    { name: 'Approve', meta: '03 — APPROVE', caption: 'SAMPLE REVIEW / FIT & FINISH', description: 'Samples are reviewed against the agreed direction so fit, details and finishing can be refined before production.', image: 'assets/process-sample.webp' },
    { name: 'Produce', meta: '04 — PRODUCE', caption: 'CUTTING / STITCHING / PRODUCTION COORDINATION', description: 'Where skilled people, machinery and coordinated production come together to make the approved garment.', image: 'assets/process-produce.webp' },
    { name: 'Inspect', meta: '05 — INSPECT', caption: 'QUALITY CHECK / MEASUREMENT / FINISHING', description: 'Finished garments are checked for construction, measurements, stitching and presentation before packing.', image: 'assets/process-inspect.webp' },
    { name: 'Deliver', meta: '06 — DELIVER', caption: 'PACKING / CARTONISATION / DISPATCH', description: 'Approved garments are folded, packed and prepared for dispatch from our production network to your brand.', image: 'assets/process-deliver.webp' }
  ];

  const pageProgress = $('#pageProgress');
  let scrollQueued = false;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const sectionProgress = (element) => {
    const rect = element.getBoundingClientRect();
    const travel = rect.height - window.innerHeight;
    if (travel <= 0) return 0;
    return clamp(-rect.top / travel, 0, 0.999999);
  };

  let activeCollection = -1;
  let activeProcess = -1;
  const lookImage = $('#lookImage');
  const lookImageWrap = $('#lookImageWrap');

  function setCollection(index, force = false) {
    index = clamp(index, 0, collections.length - 1);
    if (index === activeCollection && !force) return;
    const item = collections[index];

    $('#collectionName').textContent = item.name;
    $('#collectionDescription').textContent = item.description;
    $('#collectionNumber').textContent = `0${index + 1} / 05`;
    $('#lookIndex').textContent = `0${index + 1}`;
    $('#collectionTags').innerHTML = item.tags.map(tag => `<span>${tag}</span>`).join('');
    $('#lookAngle').textContent = item.angle;
    $$('#collectionSelector button').forEach((button, i) => {
      button.classList.toggle('active', i === index);
      button.setAttribute('aria-pressed', String(i === index));
    });

    const imageSrc = item.images[0];
    if (lookImage.getAttribute('src') !== imageSrc) {
      lookImageWrap.classList.add('is-changing');
      window.setTimeout(() => {
        lookImage.src = imageSrc;
        lookImage.alt = item.alt;
        requestAnimationFrame(() => lookImageWrap.classList.remove('is-changing'));
      }, reduceMotion ? 0 : 180);
    }

    $('#lookProgress').style.width = `${((index + 1) / 5) * 100}%`;
    activeCollection = index;
    preloadImage(collections[(index + 1) % collections.length].images[0]);
  }

  function setProcess(index, force = false) {
    index = clamp(index, 0, processSteps.length - 1);
    if (index === activeProcess && !force) return;
    const step = processSteps[index];
    $('#processNumber').textContent = `0${index + 1}`;
    $('#processName').textContent = step.name;
    $('#processDescription').textContent = step.description;
    $('#processMeta').textContent = step.meta;
    $('#processCaption').textContent = step.caption;
    $$('#processStepNav button').forEach((button, i) => {
      button.classList.toggle('active', i === index);
      button.setAttribute('aria-pressed', String(i === index));
    });

    const panel = $('#processImagePanel');
    const current = $('#processImage');
    const next = $('#processImageNext');
    next.src = step.image;
    next.alt = '';
    panel.classList.add('changing');
    window.setTimeout(() => {
      current.src = step.image;
      current.alt = `${step.name} stage: ${step.caption.toLowerCase()}`;
      panel.classList.remove('changing');
    }, reduceMotion ? 0 : 360);
    activeProcess = index;
    preloadImage(processSteps[(index + 1) % processSteps.length].image);
  }

  function updateScroll() {
    scrollQueued = false;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    pageProgress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;

    const collectionScroll = $('#collectionScroll');
    const collectionP = sectionProgress(collectionScroll);
    const collectionIndex = Math.floor(collectionP * 5);
    setCollection(collectionIndex);

    const processScroll = $('#processScroll');
    const processP = sectionProgress(processScroll);
    setProcess(Math.floor(processP * 6));
  }

  function requestScrollUpdate() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  requestScrollUpdate();

  // Land squarely in the middle of each segment so rounding never pushes it back by 1.
  function scrollToSegment(section, index, count) {
    const rect = section.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const usable = section.offsetHeight - window.innerHeight;
    const fraction = index <= 0 ? 0 : (index + 0.5) / count;
    const target = absoluteTop + (usable * fraction);
    window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  $$('#collectionSelector button').forEach(button => {
    button.addEventListener('click', () => scrollToSegment($('#collectionScroll'), Number(button.dataset.collection), 5));
  });
  $$('[data-collection-link]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      scrollToSegment($('#collectionScroll'), Number(link.dataset.collectionLink), 5);
    });
  });
  $$('#processStepNav button').forEach(button => {
    button.addEventListener('click', () => scrollToSegment($('#processScroll'), Number(button.dataset.process), 6));
  });

  // Skip buttons
  document.getElementById('skipCollection')?.addEventListener('click', () => {
    document.querySelector('#process')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  });
  document.getElementById('skipProcess')?.addEventListener('click', () => {
    document.querySelector('#network')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  });

  // Mobile navigation.
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  $$('#mainNav a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // Form prepares an email draft; it does not imply a configured server endpoint.
  $('#enquiryForm').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Craftsmen Fashions enquiry — ${data.get('category') || 'Apparel manufacturing'}`;
    const body = [
      `Name: ${data.get('name') || ''}`,
      `Company / Brand: ${data.get('company') || ''}`,
      `Email: ${data.get('email') || ''}`,
      `Phone: ${data.get('phone') || ''}`,
      `Product category: ${data.get('category') || ''}`,
      `Approximate order requirement: ${data.get('quantity') || ''}`,
      '',
      'Project details:',
      `${data.get('message') || ''}`
    ].join('\n');
    window.location.href = `mailto:craftsmenfashions@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // Warm the cache for all collection & process images when the browser is idle.
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
  idle(() => {
    collections.forEach((item) => item.images.forEach(preloadImage));
    processSteps.forEach((step) => preloadImage(step.image));
  });

  // Register service worker for fast repeat-visit image caching.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
