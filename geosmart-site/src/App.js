
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, ArrowRight, CheckCircle2, Phone, Mail, MapPin, Globe, X } from "lucide-react";

const LOGO_SRC = `${process.env.PUBLIC_URL}/images/logo.png`;
const WHATSAPP_NUMBER = "971527788199";

const HERO_IMAGES = [
  
];
const GALLERY_IMAGES = [
  
];

const STRINGS = {
  en: {
    brand: "GEOSMART",
    tagline: "GEOSMART DESIGNING  ANALAYSING DATABASE SYSTEMS",
    nav: ["Home","Services","About","Portfolio","Contact"],
    heroTitleLine1: "You have reached the right choice.",
    heroTitleLine2: "Welcome to our dear customers. How can we help you?",
    ctaPrimary: "Start a Project",
    servicesTitle: "Our Services",
    services: [
      { title: "Consultancy Project Development", desc: "From scoping to delivery across geospatial and data platforms." },
      { title: "Maritime Consultancies Services", desc: "Port & shipping analytics, AIS pipelines, safety & compliance." },
      { title: "Economical Feasibility Consultancy And Studies", desc: "Cost/benefit, market sizing, sensitivity analysis." },
      { title: "Designing The Databases", desc: "Schema design, data modeling, normalization, governance." },
    ],
    aboutTitle: "About GEOSMART",
    aboutBody: "We design, analyze, and maintain database systems and analytics for government and enterprise across the UAE, GCC, and Canada.",
    portfolioIntro: "Selected projects from our portfolio.",
    contactTitle: "Contact & Booking",
    form: {
      fullName: "Full name",
      email: "Email",
      phone: "Phone",
      details: "Project details",
      submit: "Send Inquiry",
    },
    offices: "Offices",
    shopBlurb: "Need software, data, or reports? Explore our e‑commerce add‑ons.",
    shopCta: "Visit our Store",
  },
  ar: {
    brand: "جيوسـمارت",
    tagline: "تصميم وتحليل أنظمة قواعد البيانات",
    nav: ["الرئيسية","الخدمات","من نحن","الأعمال","تواصل"],
    heroTitleLine1: "لقد وصلت إلى الخيار الصحيح.",
    heroTitleLine2: "أهلاً بعملائنا الأعزاء. كيف نساعدك؟",
    ctaPrimary: "ابدأ مشروعك",
    servicesTitle: "الخدمات",
    services: [
      { title: "الاستشارات وتطوير المشاريع", desc: "من تحديد المتطلبات حتى التسليم عبر منصات البيانات والمكانيات." },
      { title: "الاستشارات البحرية", desc: "تحليلات الموانئ والشحن، بيانات AIS، السلامة والامتثال." },
      { title: "دراسات واستشارات الجدوى الاقتصادية", desc: "تحليل التكلفة والمنفعة وتقدير السوق وتحليل الحساسية." },
      { title: "تصميم قواعد البيانات", desc: "تصميم المخططات والنمذجة والتطبيع والحوكمة." },
    ],
    aboutTitle: "من نحن",
    aboutBody: "نصمم ونحلل ونوفر صيانة لأنظمة قواعد البيانات والتحليلات للجهات الحكومية والشركات في الإمارات والخليج وكندا.",
    portfolioIntro: "مختارات من مشاريعنا.",
    contactTitle: "التواصل والحجز",
    form: {
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      details: "تفاصيل المشروع",
      submit: "إرسال الطلب",
    },
    offices: "المكاتب",
    shopBlurb: "هل تحتاج برمجيات أو بيانات أو تقارير؟ تصفّح إضافاتنا.",
    shopCta: "تسوق الآن",
  },
};

const NAV_IDS = ["home","services","about","portfolio","contact"];

function useAutoSlider(len, delay=5000) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % (len || 1)), delay);
    return () => clearInterval(id);
  }, [len, delay]);
  return [i, setI];
}

export default function App() {
  const [lang, setLang] = useState("en");
  const t = STRINGS[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const [heroIndex, setHeroIndex] = useAutoSlider(HERO_IMAGES.length || 1, 5000);
  const [lightbox, setLightbox] = useState({ open:false, src:"", i:0 });
  const heroImage = HERO_IMAGES[(heroIndex % (HERO_IMAGES.length || 1))];

  return (
    <div className="min-h-screen bg-white text-slate-800" dir={dir}>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mt-4 flex h-14 items-center justify-between rounded-full bg-white/70 backdrop-blur border border-white/60 shadow-sm px-4">
            <a href="#home" className="flex items-center gap-3 font-semibold text-lg">
              <img src={LOGO_SRC} alt="GEOSMART" className="h-7 w-auto" onError={e=>{e.currentTarget.style.display='none';}}/>
              <span className="hidden md:inline">{t.brand}</span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              {t.nav.map((label, i) => (
                <a key={label} href={`#${NAV_IDS[i]}`} className="hover:text-indigo-600 transition-colors">{label}</a>
              ))}
              <button onClick={() => setLang(lang === "en" ? "ar" : "en")} className="inline-flex items-center gap-2 rounded-2xl border px-3 py-1.5 hover:bg-slate-50">
                <Globe className="h-4 w-4"/> {lang === "en" ? "العربية" : "EN"}
              </button>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2 text-white shadow-sm hover:bg-indigo-700 transition-colors">
                {t.ctaPrimary} <ArrowRight className="h-4 w-4" />
              </a>
            </nav>
            <button className="md:hidden p-2 rounded-lg hover:bg-slate-100" onClick={() => {
              const m = document.getElementById('mobile');
              if (m) m.classList.toggle('hidden');
            }}>
              <Menu />
            </button>
          </div>
        </div>
        <div id="mobile" className="hidden md:hidden bg-white/95 backdrop-blur border-t">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-2">
            {t.nav.map((label, i) => (
              <a key={label} href={`#${NAV_IDS[i]}`} className="py-2">{label}</a>
            ))}
            <div className="flex items-center gap-2">
              <button onClick={() => setLang(lang === "en" ? "ar" : "en")} className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 hover:bg-slate-50 w-fit">
                <Globe className="h-4 w-4"/> {lang === "en" ? "العربية" : "EN"}
              </button>
              <a href="#contact" className="mt-2 inline-flex w-fit items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2 text-white shadow-sm">
                {t.ctaPrimary} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <section id="home" className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
        <div className="absolute inset-0">
          {HERO_IMAGES.length > 0 ? (
            <img src={heroImage} alt="GEOSMART hero" className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-indigo-200 via-white to-blue-100" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
        </div>
        <div className="relative z-10 h-full">
          <div className="mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="text-white max-w-2xl">
              <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="text-4xl md:text-6xl font-bold leading-tight">
                {t.heroTitleLine1}<br/>{t.heroTitleLine2}
              </motion.h1>
              <p className="mt-4 text-white/90">{t.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 text-white shadow-md hover:bg-indigo-700">
                  {t.ctaPrimary} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 inset-x-0 z-10">
          <div className="mx-auto max-w-7xl px-4 flex items-center gap-2">
            {HERO_IMAGES.map((_, i) => (
              <button key={i} onClick={() => setHeroIndex(i)} className={`h-2.5 w-2.5 rounded-full ${i===heroIndex? 'bg-white' : 'bg:white/50'}`} />
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold">{t.servicesTitle}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.services.map((card) => (
              <div key={card.title} className="rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-lg">{card.title}</h3>
                <p className="mt-2 text-slate-600 text-sm">{card.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-emerald-600 text-sm"><CheckCircle2 className="h-4 w-4"/> Quality first</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          {GALLERY_IMAGES.length > 0 ? (
            <img src={GALLERY_IMAGES[0]} alt="About" className="rounded-3xl shadow-2xl" />
          ) : (
            <div className="h-64 bg-white rounded-3xl border" />
          )}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">{t.aboutTitle}</h2>
            <p className="mt-4 text-slate-700">{t.aboutBody}</p>
            <ul className="mt-6 grid grid-cols-2 gap-4 text-sm">
              {["Mobile‑first","Accessibility‑minded","Performance focused","Analytics ready"].map(x => (
                <li key={x} className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500"/>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Portfolio</h2>
              <p className="mt-2 text-slate-600 max-w-2xl">{t.portfolioIntro}</p>
            </div>
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-4 py-2 hover:bg-slate-50">Request a quote</a>
          </div>
          <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
            {GALLERY_IMAGES.map((src, i) => (
              <button key={src} className="mb-4 w-full overflow-hidden rounded-2xl border border-slate-200 hover:shadow-lg" onClick={() => setLightbox({open:true, src, i})}>
                <img src={src} alt={`Work ${i+1}`} className="w-full h-auto" />
              </button>
            ))}
          </div>
        </div>
        {lightbox.open && (
          <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4" onClick={() => setLightbox({open:false, src:"", i:0})}>
            <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              <button className="absolute -top-10 right-0 text-white" onClick={() => setLightbox({open:false, src:"", i:0})}><X className="h-8 w-8"/></button>
              <img src={lightbox.src} alt="Enlarged" className="w-full h-auto rounded-xl" />
            </div>
          </div>
        )}
      </section>

      <section id="contact" className="py-16 md:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">{t.contactTitle}</h2>
            <div className="mt-6 space-y-3 text-slate-700 text-sm md:text-base">
              <p className="flex items-center gap-2"><Phone className="h-5 w-5 text-indigo-600"/> +971 52 778 8199</p>
              <p className="flex items-center gap-2"><Mail className="h-5 w-5 text-indigo-600"/> msajallad@gmail.com</p>
              <p className="flex items-center gap-2"><Mail className="h-5 w-5 text-indigo-600"/> info@geosmart.com</p>
              <p className="flex items-start gap-2"><MapPin className="h-5 w-5 text-indigo-600 mt-0.5"/> 132 Al Mhali St - Al Danah - E2 - Abu Dhabi - UAE<br/>639 11TH AVENUE, Calgary - Canada</p>
            </div>
            <div className="mt-6 rounded-2xl border p-4 bg-white">
              <p className="text-sm text-slate-700">{t.shopBlurb}</p>
              <a href="#" className="mt-3 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">{t.shopCta} <ArrowRight className="h-4 w-4"/></a>
            </div>
            <div className="mt-8">
              <p className="font-semibold text-slate-800">{t.offices}</p>
              <div className="mt-3 grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden border">
                  <iframe title="Abu Dhabi" src="https://www.google.com/maps?q=132%20Al%20Mhali%20St%20-%20Al%20Danah%20-%20E2%20-%20Abu%20Dhabi%20-%20UAE&output=embed" className="w-full h-52" loading="lazy"></iframe>
                </div>
                <div className="rounded-xl overflow-hidden border">
                  <iframe title="Calgary" src="https://www.google.com/maps?q=639%2011TH%20AVENUE%20Calgary&output=embed" className="w-full h-52" loading="lazy"></iframe>
                </div>
              </div>
            </div>
          </div>
          <form onSubmit={(e)=> {e.preventDefault(); alert('You have reached the right choice. Welcome to our dear customers. How can we help you?');}} className="rounded-3xl border border-slate-200 p-6 shadow-sm bg-white">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-sm text-slate-600">{t.form.fullName}</label>
                <input required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder={lang==='ar'? 'الاسم' : 'John Doe'} />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-600">{t.form.email}</label>
                  <input type="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="you@email.com" />
                </div>
                <div>
                  <label className="text-sm text-slate-600">{t.form.phone}</label>
                  <input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder={lang==='ar'? '+971…' : '+971…'} />
                </div>
              </div>
              <div>
                <label className="text-sm text-slate-600">{t.form.details}</label>
                <textarea rows={5} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder={lang==='ar'? 'اكتب تفاصيل المشروع…' : 'Tell us what you need…'} />
              </div>
              <button className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700">{t.form.submit} <ArrowRight className="h-4 w-4" /></button>
              <p className="text-xs text-slate-500">By submitting, you agree to our terms and privacy policy.</p>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2 font-semibold text-lg">
              <span className="inline-block h-3 w-3 rounded-full bg-blue-600" />
              <span className="inline-block h-3 w-3 rounded-full bg-indigo-900" />
              <span className="ml-2">{t.brand}</span>
            </div>
            <p className="mt-3 text-sm text-slate-600 max-w-sm">{t.tagline}</p>
          </div>
          <div className="text-sm text-slate-600">
            <p className="font-semibold text-slate-800">{t.offices}</p>
            <ul className="mt-2 space-y-1">
              <li>Abu Dhabi, UAE – Al Danah, 132 Al Mhali St</li>
              <li>Calgary, Canada – 639 11TH AVENUE</li>
            </ul>
          </div>
          <div className="text-sm text-slate-600">
            <p className="font-semibold text-slate-800">Links</p>
            <ul className="mt-2 space-y-1">
              {t.nav.map((label, i) => (
                <li key={label}><a href={`#${NAV_IDS[i]}`} className="hover:text-indigo-600">{label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 text-xs text-slate-500">© {new Date().getFullYear()} GEOSMART. All rights reserved.</div>
      </footer>

      <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 rounded-full shadow-lg bg-emerald-500 text-white px-4 py-3 md:px-5 md:py-4">
        WhatsApp
      </a>
    </div>
  );
}
