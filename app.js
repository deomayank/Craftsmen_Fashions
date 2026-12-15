(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const categories = [
    { name: "T-shirts", description: "A considered foundation. The camera sweeps around a model to reveal fit, drape and the back construction.", spec: "JERSEY · FIT · FINISH", color: "01 — MIDNIGHT JERSEY", image: "assets/runway-tee-01.webp", frames: Array.from({ length: 6 }, (_, i) => `assets/runway-tee-${String(i + 1).padStart(2, "0")}.webp`), frameAlt: ["Front view", "Three-quarter view", "Side profile", "Back view", "Opposite side profile", "Front three-quarter view"] },
    { name: "Track pants", description: "Technical comfort with considered pocketing, clean seam lines and a confident athletic silhouette.", spec: "WAISTBAND · POCKETS · PANELS", color: "02 — TECHNICAL BLACK", image: "assets/runway-track-still.webp", cameraNote: "EDITORIAL CAMERA SWEEP · SINGLE ANGLE" },
    { name: "Joggers", description: "Refined off-duty proportions: tapered fits, structured cuffs and tactile mid-weight fabrics.", spec: "TAPER · CUFF · TEXTURE", color: "03 — WARM TAUPE", image: "assets/runway-jogger-still.webp", cameraNote: "EDITORIAL CAMERA SWEEP · SINGLE ANGLE" },
    { name: "Jackets", description: "Layering pieces shaped by structure, hardware, panel geometry and finishing precision.", spec: "COLLAR · ZIP · CONSTRUCTION", color: "04 — OLIVE / GRAPHITE", image: "assets/runway-jacket-still.webp", cameraNote: "EDITORIAL CAMERA SWEEP · SINGLE ANGLE" },
    { name: "Hoodies", description: "Modern essentials with considered hood shapes, fleece weight, clean proportions and refined details.", spec: "HOOD · FLEECE · FINISH", color: "05 — SLATE / PETROL", image: "assets/runway-hoodie-still.webp", cameraNote: "EDITORIAL CAMERA SWEEP · SINGLE ANGLE" }
  ];

  const processSteps = [
    { title: "Brief", meta: "01 — MATERIAL", caption: "FABRIC SELECTION / TEXTURE / HANDFEEL", description: "We align on the brief, fabric direction, colour, weight and intended hand feel before development begins.", scene: "fabric", image: "https://images.pexels.com/videos/7775093/pexels-photo-7775093.jpeg?auto=compress&dpr=1&h=750&w=1260", fallback: "assets/process-brief.webp", credit: "Ron Lach / Pexels" },
    { title: "Develop", meta: "02 — DESIGN", caption: "PATTERN / CONSTRUCTION / DETAIL", description: "Design intent becomes a workable garment through pattern, construction logic, fabric behaviour and sampling.", scene: "develop", image: "https://images.pexels.com/videos/6765465/pexels-photo-6765465.jpeg?auto=compress&dpr=1&h=750&w=1260", fallback: "assets/process-develop.webp", credit: "Tima Miroshnichenko / Pexels" },
    { title: "Approve", meta: "03 — SAMPLE", caption: "FIT REVIEW / SAMPLE REFINEMENT", description: "Samples bring the idea into focus. Fit, fabric, finish and key details are reviewed before production moves ahead.", scene: "approve", image: "https://images.pexels.com/videos/9853175/abdomen-adult-applying-art-9853175.jpeg?auto=compress&dpr=1&h=750&w=1260", fallback: "assets/process-sample.webp", credit: "Ron Lach / Pexels" },
    { title: "Produce", meta: "04 — MANUFACTURE", caption: "CUTTING / STITCHING / PRODUCTION", description: "Production brings people, process and precision together across the owned facility and manufacturing network.", scene: "produce", image: "https://images.pexels.com/videos/31371169/blue-collar-workers-blue-collar-workers-factory-worker-indian-blue-collar-workers-31371169.jpeg?auto=compress&dpr=1&h=750&w=1260", fallback: "assets/process-produce.webp", credit: "EqualStock IN / Pexels" },
    { title: "Inspect", meta: "05 — QUALITY", caption: "MEASURE / CHECK / FINISH", description: "Finished garments are checked for measurements, stitching, finishing and agreed quality requirements.", scene: "inspect", image: "https://images.pexels.com/videos/32243773/pexels-photo-32243773.jpeg?auto=compress&dpr=1&h=750&w=1260", fallback: "assets/process-inspect.webp", credit: "Usman AbdulrasheedGambo / Pexels" },
    { title: "Deliver", meta: "06 — DISPATCH", caption: "PACK / CARTON / DISPATCH", description: "Approved garments are folded, packed and prepared for dispatch to your brand and its next destination.", scene: "deliver", image: "https://images.pexels.com/videos/6169121/pexels-photo-6169121.jpeg?auto=compress&dpr=1&h=750&w=1260", fallback: "assets/process-deliver.webp", credit: "Tima Miroshnichenko / Pexels" }
  ];

  const runwayStage = $("#runwayStage");
  const runwayImage = $("#runwayImage");
  let activeRunway = -1;
  let activeRunwayFrame = -1;
  const renderRunway = (index, localProgress = 0) => {
    const item = categories[index];
    if (index !== activeRunway) {
      activeRunway = index;
      activeRunwayFrame = -1;
      runwayStage.dataset.stage = String(index);
      $("#runwayIndex").textContent = `${String(index + 1).padStart(2, "0")} / 05`;
      $("#collection-title").textContent = item.name;
      $("#runwayDescription").textContent = item.description;
      $("#runwaySpec").textContent = item.spec;
      $("#runwayColor").textContent = item.color;
      $("#runwayArtNumber").textContent = String(index + 1).padStart(2, "0");
      runwayImage.alt = `${item.name} editorial study — adult male fashion model`;
      runwayStage.dataset.camera = item.frames ? "turntable" : "editorial";
      $("#runwayCameraNote").textContent = item.frames ? "SCROLL-SCRUBBED ANGLE SEQUENCE" : item.cameraNote;
      $$('[data-runway-jump]').forEach((button) => {
        const active = Number(button.dataset.runwayJump) === index;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
    const frames = item.frames;
    const frameIndex = frames ? (reducedMotion ? 0 : Math.min(frames.length - 1, Math.floor(Math.max(0, localProgress) * frames.length))) : 0;
    const imageSource = frames ? frames[frameIndex] : item.image;
    runwayImage.alt = `${item.name} editorial study — ${frames ? item.frameAlt[frameIndex] : "campaign photograph"}`;
    if (activeRunwayFrame !== frameIndex || runwayImage.dataset.src !== imageSource) {
      activeRunwayFrame = frameIndex;
      runwayImage.classList.add("is-frame-changing");
      runwayImage.src = imageSource;
      runwayImage.dataset.src = imageSource;
      runwayImage.dataset.frame = String(frameIndex);
      window.setTimeout(() => runwayImage.classList.remove("is-frame-changing"), 100);
    }
    // A real six-angle generated turntable is scrubbed for T-shirts. The other four
    // categories use independent editorial imagery with an honest 2.5D camera move;
    // they are not presented as complete 360-degree scans.
    const cameraX = (frames || reducedMotion) ? 0 : (-2.7 + localProgress * 5.4);
    const cameraY = (frames || reducedMotion) ? 0 : (1.4 - localProgress * 2.8);
    const scale = (frames || reducedMotion) ? 1 : 1.025 + Math.sin(localProgress * Math.PI) * .06;
    const tilt = (frames || reducedMotion) ? 0 : (-.6 + localProgress * 1.2);
    runwayImage.style.setProperty("--camera-x", `${cameraX.toFixed(2)}%`);
    runwayImage.style.setProperty("--camera-y", `${cameraY.toFixed(2)}%`);
    runwayImage.style.setProperty("--camera-scale", scale.toFixed(3));
    runwayImage.style.setProperty("--camera-tilt", `${tilt.toFixed(2)}deg`);
    runwayStage.style.setProperty("--runway-local-progress", localProgress.toFixed(3));
    $("#runwayProgress").style.width = `${((index + localProgress) / categories.length) * 100}%`;
  };

  const processStage = $("#processStage");
  const processArt = $("#processArt");
  const processSceneImage = $("#processSceneImage");
  const processSceneNext = $("#processSceneNext");
  const processSceneWipe = $("#processSceneWipe");
  let activeProcess = -1;
  const setProcessImage = (element, source, fallback) => {
    element.onerror = () => {
      element.onerror = null;
      if (fallback && element.src !== new URL(fallback, document.baseURI).href) element.src = fallback;
    };
    element.src = source;
  };
  const renderProcess = (index, localProgress = 0) => {
    const item = processSteps[index];
    if (index !== activeProcess) {
      if (activeProcess < 0) {
        setProcessImage(processSceneImage, item.image, item.fallback);
      } else {
        // Promote the already-revealed image to the base layer; stage changes never
        // flash to an empty background. The next scene is wiped in by scroll progress.
        processSceneImage.src = processSceneNext.currentSrc || processSceneNext.src;
      }
      setProcessImage(processSceneNext, item.image, item.fallback);
      activeProcess = index;
      processStage.dataset.stage = String(index);
      $("#processStepNumber").textContent = String(index + 1).padStart(2, "0");
      $("#processStepTitle").textContent = item.title;
      $("#processStepDescription").textContent = item.description;
      $("#processArtMeta").textContent = item.meta;
      $("#processArtCaption").textContent = item.caption;
      processArt.dataset.credit = item.credit;
      $$('[data-process-jump]').forEach((button) => {
        const active = Number(button.dataset.processJump) === index;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
    const percent = Math.round(((index + localProgress) / processSteps.length) * 100);
    $("#processProgress").style.width = `${percent}%`;
    $("#processPercent").textContent = `${Math.max(1, percent)}%`;
    // The next photographic environment is uncovered from left to right as the
    // visitor moves through each pinned stage, while the base environment pulls back.
    const reveal = reducedMotion ? 100 : Math.max(3, Math.min(100, 3 + localProgress * 97));
    const x = reducedMotion ? 0 : (localProgress - .5) * -5.5;
    const y = reducedMotion ? 0 : (localProgress - .5) * -2.7;
    const baseZoom = reducedMotion ? 1 : 1.12 - localProgress * .055;
    const nextZoom = reducedMotion ? 1 : 1.115 - localProgress * .08;
    processSceneImage.style.transform = `translate3d(${(x * -.5).toFixed(2)}%, ${(y * -.5).toFixed(2)}%, 0) scale(${baseZoom.toFixed(3)})`;
    processSceneImage.style.filter = `brightness(${(.78 - localProgress * .16).toFixed(3)}) contrast(1.1) saturate(.82)`;
    processSceneNext.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${nextZoom.toFixed(3)})`;
    processSceneNext.style.clipPath = `inset(0 ${100 - reveal}% 0 0)`;
    processSceneNext.style.filter = `brightness(${(.8 + localProgress * .08).toFixed(3)}) contrast(1.08) saturate(.86)`;
    processSceneWipe.style.left = `${reveal}%`;
    processArt.style.setProperty("--scene-progress", localProgress.toFixed(3));
    processArt.style.setProperty("--scene-light", String(.18 + localProgress * .25));
  };

  const getSectionProgress = (section) => {
    const rect = section.getBoundingClientRect();
    const distance = Math.max(1, section.offsetHeight - window.innerHeight);
    const passed = -rect.top;
    return Math.max(0, Math.min(0.999999, passed / distance));
  };

  let ticking = false;
  const updateScrollScenes = () => {
    ticking = false;
    const runway = $("#runwayScroll");
    const process = $("#processScroll");
    if (runway) {
      const progress = getSectionProgress(runway);
      const scaled = progress * categories.length;
      const index = Math.min(categories.length - 1, Math.floor(scaled));
      renderRunway(index, scaled - index);
    }
    if (process) {
      const progress = getSectionProgress(process);
      const scaled = progress * processSteps.length;
      const index = Math.min(processSteps.length - 1, Math.floor(scaled));
      renderProcess(index, scaled - index);
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pageProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    $("#pageProgress").style.width = `${Math.max(0, Math.min(1, pageProgress)) * 100}%`;
  };
  const requestScrollUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollScenes);
    }
  };
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });

  const jumpToSectionIndex = (section, index, count) => {
    const total = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY + (total * (index / count));
    window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  };
  $$("[data-runway-jump]").forEach((button) => button.addEventListener("click", () => jumpToSectionIndex($("#runwayScroll"), Number(button.dataset.runwayJump), categories.length)));
  $$("[data-process-jump]").forEach((button) => button.addEventListener("click", () => jumpToSectionIndex($("#processScroll"), Number(button.dataset.processJump), processSteps.length)));
  $$("[data-category-link]").forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    jumpToSectionIndex($("#runwayScroll"), Number(link.dataset.categoryLink), categories.length);
  }));

  // India map: pins use the supplied city-centre coordinates and are placed against the Survey of India reference graticule.
  const mapLocations = [
    { id: "pune", name: "Pune, Maharashtra", kind: "OFFICE / BUSINESS BASE", detail: "Company office and primary contact location.", lat: 18.5204, lon: 73.8567, dx: 22, dy: -20, office: true },
    { id: "delhi", name: "Delhi", kind: "OWNED MANUFACTURING FACILITY", detail: "Owned apparel manufacturing facility.", lat: 28.6139, lon: 77.2090, dx: 22, dy: -18 },
    { id: "ludhiana", name: "Ludhiana, Punjab", kind: "MANUFACTURING NETWORK", detail: "Manufacturing relationship in the extended network.", lat: 30.9010, lon: 75.8573, dx: -128, dy: -18 },
    { id: "tiruppur", name: "Tiruppur, Tamil Nadu", kind: "MANUFACTURING NETWORK", detail: "Manufacturing relationship in the extended network.", lat: 11.1085, lon: 77.3411, dx: 22, dy: -18 },
    { id: "surat", name: "Surat, Gujarat", kind: "MANUFACTURING NETWORK", detail: "Manufacturing relationship in the extended network.", lat: 21.1702, lon: 72.8311, dx: -96, dy: -18 }
  ];
  // The overlay uses the 70°E–100°E / 10°N–40°N graticule visible on the
  // official Survey of India 1:16M reference sheet. Positions remain city-centre
  // reference points, not factory or office street addresses.
  const project = ({ lat, lon }) => ({ x: 171 + (lon - 70) * 26.2, y: 749 + (20 - lat) * 33.4 });
  const pinsRoot = $("#mapPins");
  const tooltip = $("#mapTooltip");
  const setMapLocation = (location, pin) => {
    $$(".map-pin", pinsRoot).forEach((item) => item.classList.toggle("selected", item === pin));
    $(".map-tip-type", tooltip).textContent = location.kind;
    $(".map-tooltip b", tooltip).textContent = location.name;
    $(".map-tooltip small", tooltip).textContent = location.detail;
  };
  const punePoint = project(mapLocations[0]);
  const connectorIds = { delhi: "networkLineOne", surat: "networkLineTwo", tiruppur: "networkLineThree", ludhiana: "networkLineFour" };
  mapLocations.slice(1).forEach((location) => {
    const target = project(location);
    const controlX = (punePoint.x + target.x) / 2 + (target.y - punePoint.y) * 0.12;
    const controlY = (punePoint.y + target.y) / 2 - (target.x - punePoint.x) * 0.12;
    const line = $("#" + connectorIds[location.id]);
    if (line) line.setAttribute("d", `M${punePoint.x.toFixed(1)} ${punePoint.y.toFixed(1)} Q${controlX.toFixed(1)} ${controlY.toFixed(1)} ${target.x.toFixed(1)} ${target.y.toFixed(1)}`);
  });
  mapLocations.forEach((location, index) => {
    const { x, y } = project(location);
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", `map-pin ${location.office ? "office" : "network"}`);
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");
    group.setAttribute("aria-label", `${location.name}: ${location.kind}`);
    group.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    group.innerHTML = `<circle class="pin-halo" r="22"/><circle class="pin-core" r="11"/><text x="${location.dx}" y="${location.dy}">${location.name.split(",")[0].toUpperCase()}</text>`;
    group.addEventListener("click", () => setMapLocation(location, group));
    group.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setMapLocation(location, group); } });
    pinsRoot.appendChild(group);
    if (index === 0) group.classList.add("selected");
  });

  // Mobile navigation: closes after a selection and supports Escape.
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    mainNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    mainNav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  });
  $$(".main-nav a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

  // The form is intentionally backend-free: it prepares an email draft in the visitor's mail app.
  $("#enquiryForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `Business enquiry — ${data.get("category")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Company / Brand: ${data.get("company") || "Not provided"}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Product category: ${data.get("category")}`,
      `Approx. order requirement: ${data.get("quantity") || "Not provided"}`,
      "",
      "Requirement:",
      data.get("message")
    ].join("\n");
    const mailto = `mailto:craftsmenfashions@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $("#formNote").textContent = "Your email app should open with the enquiry details pre-filled. Review and send the email from there.";
    window.location.href = mailto;
  });

  $("#currentYear").textContent = String(new Date().getFullYear());
  renderRunway(0, 0);
  renderProcess(0, 0);
  updateScrollScenes();
})();
