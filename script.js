// Keep the copyright year current automatically on every calendar year.
function updateCopyrightYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}
updateCopyrightYear();

// PrismHolo Interactive Logic
const pseoLocations = [
  {
    city: "Nairobi CBD & Westlands",
    region: "central",
    regionLabel: "Nairobi & Central",
    slug: "/locations/nairobi-digital-marketing/",
    desc: "High-intent commercial landing page targeting startups, agencies, and enterprise brands in Westlands, Upper Hill, and Nairobi CBD.",
    keywords: "digital marketing agency Nairobi, AI consulting Westlands, SEO services Kenya"
  },
  {
    city: "Kiambu & Thika",
    region: "central",
    regionLabel: "Nairobi & Central",
    slug: "/locations/kiambu-thika-seo/",
    desc: "Localized growth hub built for real estate, clinics, and retail businesses expanding across Kiambu County and Thika Road.",
    keywords: "SEO agency Kiambu, digital marketing Thika, social media management Ruaka"
  },
  {
    city: "Mombasa",
    region: "coast",
    regionLabel: "Coast",
    slug: "/locations/mombasa-marketing-agency/",
    desc: "Hospitality, logistics, and tourism-focused pSEO template designed to capture seasonal and year-round coastal search demand.",
    keywords: "digital marketing Mombasa, hotel SEO Kenya coast, Instagram ads Mombasa"
  },
  {
    city: "Malindi & Kilifi",
    region: "coast",
    regionLabel: "Coast",
    slug: "/locations/kilifi-malindi-growth/",
    desc: "Travel and eco-resort acquisition page combining local SEO with short-form visual content funnels.",
    keywords: "marketing agency Kilifi, resort SEO Malindi, AI automation coastal businesses"
  },
  {
    city: "Nakuru",
    region: "rift",
    regionLabel: "Rift Valley & West",
    slug: "/locations/nakuru-digital-marketing/",
    desc: "Regional hub capturing fast-growing agricultural, hospitality, and SME service queries in Nakuru City.",
    keywords: "digital marketing Nakuru, web design Nakuru, programmatic SEO Kenya"
  },
  {
    city: "Eldoret",
    region: "rift",
    regionLabel: "Rift Valley & West",
    slug: "/locations/eldoret-seo-consulting/",
    desc: "Lead-generation landing page tailored for healthcare, education, and commercial enterprises in Uasin Gishu.",
    keywords: "SEO services Eldoret, AI consulting Eldoret, social media agency Rift Valley"
  },
  {
    city: "Kisumu",
    region: "rift",
    regionLabel: "Rift Valley & West",
    slug: "/locations/kisumu-growth-agency/",
    desc: "Lake-region digital hub helping local retailers and service providers rank on Google and convert Instagram traffic.",
    keywords: "digital marketing Kisumu, local SEO Kisumu, performance ads western Kenya"
  },
  {
    city: "Naivasha",
    region: "rift",
    regionLabel: "Rift Valley & West",
    slug: "/locations/naivasha-marketing-hub/",
    desc: "Dedicated hospitality, events, and floriculture B2B SEO page structured for high-value conference and resort leads.",
    keywords: "resort marketing Naivasha, SEO Naivasha, AI lead automation Kenya"
  }
];

const pseoGrid = document.getElementById("pseo-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("pseo-modal");
const closeModalBtn = document.getElementById("close-modal");
const dismissModalBtn = document.getElementById("modal-dismiss");
const modalCta = document.getElementById("modal-cta");
let lastFocusedTrigger = null;

function renderLocations(filter = "all") {
  if (!pseoGrid) return;
  const filtered = filter === "all"
    ? pseoLocations
    : pseoLocations.filter(loc => loc.region === filter);

  pseoGrid.innerHTML = filtered.map(loc => `
    <button type="button" data-city="${loc.city}" class="text-left group bg-brand-purpleSoft/50 hover:bg-white p-6 rounded-2xl border border-gray-200 hover:border-brand-purple transition-all shadow-sm hover:shadow-md">
      <span class="text-[11px] font-bold uppercase tracking-wider text-brand-purple">${loc.regionLabel}</span>
      <h3 class="mt-2 font-bold text-brand-black group-hover:text-brand-purple transition-colors">${loc.city}</h3>
      <span class="mt-4 inline-flex items-center text-xs font-bold text-brand-black group-hover:text-brand-gold transition-colors">
        Preview page &rarr;
      </span>
    </button>
  `).join("");

  pseoGrid.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      const loc = pseoLocations.find(item => item.city === btn.dataset.city);
      if (!loc || !modal) return;
      lastFocusedTrigger = btn;
      document.getElementById("modal-region-tag").textContent = loc.regionLabel;
      document.getElementById("modal-title").textContent = loc.city;
      document.getElementById("modal-desc").textContent = loc.desc;
      document.getElementById("modal-keywords").textContent = loc.keywords;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      closeModalBtn?.focus();
    });
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => {
      b.classList.remove("active", "bg-brand-purple", "text-white", "border-brand-purple");
      b.classList.add("border-gray-200", "text-gray-700");
    });
    btn.classList.add("active", "bg-brand-purple", "text-white", "border-brand-purple");
    btn.classList.remove("border-gray-200", "text-gray-700");
    renderLocations(btn.dataset.filter);
  });
});

function hideModal() {
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  if (lastFocusedTrigger) {
    lastFocusedTrigger.focus();
    lastFocusedTrigger = null;
  }
}

closeModalBtn?.addEventListener("click", hideModal);
dismissModalBtn?.addEventListener("click", hideModal);
modalCta?.addEventListener("click", () => {
  lastFocusedTrigger = null;
  hideModal();
});
modal?.addEventListener("click", (e) => {
  if (e.target === modal) hideModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
    hideModal();
  }
});

// Mobile Menu Toggle + auto-close on link click
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
mobileBtn?.addEventListener("click", () => {
  const isHidden = mobileMenu?.classList.toggle("hidden");
  mobileBtn.setAttribute("aria-expanded", String(!isHidden));
});
mobileMenu?.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    mobileBtn?.setAttribute("aria-expanded", "false");
  });
});

// Consultation Form Handling
const form = document.getElementById("consultation-form");
const feedback = document.getElementById("form-feedback");
const WHATSAPP_NUMBER = "254706855633";
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = (id) => {
    const el = document.getElementById(id);
    return el && "value" in el ? String(el.value).trim() : "";
  };
  const serviceSelect = document.getElementById("service");
  const service = serviceSelect instanceof HTMLSelectElement
    ? serviceSelect.options[serviceSelect.selectedIndex].text
    : "your inquiry";
  const name = val("name");
  const email = val("email");
  const business = val("business");
  const message = val("message");

  const text = [
    "Hello PrismHolo, I'd like to book a consultation.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    business ? `Business: ${business}` : null,
    `Primary service: ${service}`,
    "",
    `Project details: ${message}`
  ].filter(line => line !== null).join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url;

  if (feedback) {
    feedback.textContent = `Thanks, ${name}! Opening WhatsApp so you can send your ${service} consultation request.`;
    feedback.classList.remove("hidden");
  }
  form.reset();
});

// Initial render
renderLocations("all");
