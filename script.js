const navigationToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector(".primary-nav");
const navLinks = document.querySelectorAll(".primary-nav a");
const scrollProgress = document.getElementById("scrollProgress");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover)").matches;

const updateScrollProgress = () => {
  if (!scrollProgress) {
    return;
  }

  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
};

updateScrollProgress();
window.addEventListener("scroll", updateScrollProgress, { passive: true });

if (navigationToggle && primaryNav) {
  navigationToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navigationToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navigationToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealItems = document.querySelectorAll("[data-reveal]");
const statNumbers = document.querySelectorAll(".stat-number");
const rotatingWord = document.getElementById("rotatingWord");

const animateValue = (element) => {
  const target = Number(element.dataset.value || 0);
  const suffix = element.dataset.suffix || "";
  const duration = 1400;
  const startTime = performance.now();

  const update = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(target * eased);
    element.textContent = `${currentValue}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = `${target}${suffix}`;
    }
  };

  requestAnimationFrame(update);
};

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => revealObserver.observe(item));

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateValue(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  statNumbers.forEach((item) => statsObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
  statNumbers.forEach((item) => {
    item.textContent = `${item.dataset.value || 0}${item.dataset.suffix || ""}`;
  });
}

if (rotatingWord && !reducedMotion) {
  const rotatingWords = [
    "güneşle beslenen",
    "verim odaklı",
    "mobiliteye hazır"
  ];

  let currentIndex = 0;

  window.setInterval(() => {
    rotatingWord.classList.add("is-swapping");

    window.setTimeout(() => {
      currentIndex = (currentIndex + 1) % rotatingWords.length;
      rotatingWord.textContent = rotatingWords[currentIndex];
      rotatingWord.classList.remove("is-swapping");
    }, 220);
  }, 2600);
}

const serviceButtons = document.querySelectorAll(".service-switch");
const serviceTitle = document.getElementById("serviceTitle");
const serviceDescription = document.getElementById("serviceDescription");
const serviceFocus = document.getElementById("serviceFocus");
const serviceScope = document.getElementById("serviceScope");
const serviceBadge = document.getElementById("serviceBadge");
const serviceList = document.getElementById("serviceList");
const architecturePanel = document.querySelector(".architecture-panel");

const serviceContent = {
  ges: {
    badge: "Kurumsal üretim",
    title: "GES altyapısı ile tüketimi üretime bağlayın",
    description: "Çatı veya arazi tipi sistemler için yatırım kararından devreye almaya kadar tüm aşamalar aynı ekip koordinasyonunda yürütülür.",
    focus: "Üretim optimizasyonu",
    scope: "Fizibilite + EPC + izleme",
    items: [
      "Tüketim profiline uygun kapasite senaryosu hazırlanır.",
      "Çatı, saha ve elektrik altyapısı birlikte değerlendirilir.",
      "Kurulum sonrası performans görünürlüğü kurgulanır."
    ]
  },
  heat: {
    badge: "Verimli iklimlendirme",
    title: "Isı pompası ile konfor ve tasarrufu aynı denklemde kurun",
    description: "Yeni projelerde veya mevcut dönüşümlerde, ısıtma-soğutma ve sıcak su ihtiyacı için doğru kapasite ve doğru cihaz mimarisi oluşturulur.",
    focus: "Yüksek verim",
    scope: "Yük hesabı + sistem geçişi",
    items: [
      "Yapı tipine ve kullanım alışkanlığına göre sistem boyutlandırılır.",
      "Mevcut kazan veya iklimlendirme altyapısıyla geçiş senaryosu hazırlanır.",
      "Konfor beklentisi korunurken enerji tüketimi optimize edilir."
    ]
  },
  charge: {
    badge: "Elektrikli mobilite",
    title: "Şarj altyapısını bugünün ihtiyacına ve yarının büyümesine göre kurun",
    description: "Kurumsal otoparklar, filolar ve yaşam alanları için erişilebilir, yönetilebilir ve ölçeklenebilir şarj istasyonu kurguları tasarlanır.",
    focus: "Süreklilik ve erişim",
    scope: "AC/DC kurgu + yük yönetimi",
    items: [
      "Kullanım yoğunluğuna uygun cihaz tipi ve yerleşim belirlenir.",
      "Elektrik altyapısı ve yük dağılımı sürdürülebilir büyüme için planlanır.",
      "GES veya diğer enerji üretim sistemleriyle birlikte çalışabilecek yapı hazırlanır."
    ]
  }
};

const renderService = (key) => {
  const content = serviceContent[key];

  if (!content || !serviceTitle || !serviceDescription || !serviceFocus || !serviceScope || !serviceBadge || !serviceList) {
    return;
  }

  serviceBadge.textContent = content.badge;
  serviceTitle.textContent = content.title;
  serviceDescription.textContent = content.description;
  serviceFocus.textContent = content.focus;
  serviceScope.textContent = content.scope;
  serviceList.innerHTML = content.items.map((item) => `<li>${item}</li>`).join("");
};

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.service;
    serviceButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderService(key);

    if (architecturePanel && !reducedMotion) {
      architecturePanel.classList.remove("is-refreshing");
      void architecturePanel.offsetWidth;
      architecturePanel.classList.add("is-refreshing");
    }
  });
});

if (canHover && !reducedMotion) {
  const tiltElements = document.querySelectorAll("[data-tilt]");

  tiltElements.forEach((element) => {
    element.addEventListener("mousemove", (event) => {
      const rect = element.getBoundingClientRect();
      const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
      const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = offsetX * 10;
      const rotateX = offsetY * -10;

      element.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    element.addEventListener("mouseleave", () => {
      element.style.transform = "";
    });
  });
}

const contactForm = document.getElementById("contactForm");
const outputTitle = document.getElementById("outputTitle");
const outputText = document.getElementById("outputText");

const serviceSummary = {
  GES: "İlk görüşmede yıllık tüketim, çatı veya saha uygunluğu ve hedeflenen kapasite çerçevesi netleştirilebilir.",
  "Isı Pompası": "İlk görüşmede yapı tipi, kullanım alışkanlığı ve mevcut mekanik altyapının dönüşüm senaryosu ele alınabilir.",
  "Şarj İstasyonu": "İlk görüşmede kullanıcı yoğunluğu, güç altyapısı ve genişlemeye açık şarj kurgusu planlanabilir.",
  "Entegre Çözüm": "İlk görüşmede üretim, iklimlendirme ve mobilite başlıkları aynı yatırım senaryosu içinde sıralanabilir."
};

if (contactForm && outputTitle && outputText) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name")?.toString().trim();
    const company = formData.get("company")?.toString().trim();
    const service = formData.get("service")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !company || !service) {
      contactForm.reportValidity();
      return;
    }

    outputTitle.textContent = `${company} için ${service} odaklı ön değerlendirme akışı hazır.`;
    outputText.textContent = `${name} tarafından iletilen talep, proje görüşmesinde kullanılacak ilk çerçeveyi oluşturur. ${serviceSummary[service] || ""}${message ? ` Proje notu: ${message}` : ""}`;
  });
}
