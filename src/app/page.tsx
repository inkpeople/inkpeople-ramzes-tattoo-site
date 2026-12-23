"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, CalendarCheck, Images, Instagram, Send, Users, Youtube, Play,
  MapPin, MessageCircle, Sparkles, ExternalLink, Star, Phone, Globe2
} from "lucide-react";

declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        ready: () => void;
        expand: () => void;
        setHeaderColor?: (color: string) => void;
        setBackgroundColor?: (color: string) => void;
      };
    };
  }
}

const links = {
  booking: "https://t.me/TattooManagerAppBot",
  phone: "tel:+79963815003",
  vk: "https://vk.ru/blacktattoo54",
  vkMessage: "https://vk.me/blacktattoo54",
  telegram: "https://t.me/Ramzestattooer",
  instagram: "https://www.instagram.com/ramzestattooer?cnvx=b3JjcW94dXFqMmhs",
  youtube: "https://youtube.com/@ramzestattoo?si=2qPgCLezt7NOlhiJ",
  rutube: "https://rutube.ru/channel/18499899/",
  inkppl: "https://inkppl.com/user/ramzes",
  portfolio: "https://vk.ru/album-165526060_310733245",
  yandex: "https://yandex.ru/maps/org/ramzes/132099718929?si=wx520cwexz0c6b226x3pwj5fv8",
  twoGis: "https://2gis.ru/novosibirsk/geo/70000001100325313?inv_by=01ba9cdd87aa49a1a81860a01aa8c325&inv_ts=1797735722"
};

const socials = [
  { title: "ВКонтакте", detail: "Сообщество и новости", href: links.vk, icon: Users, tone: "vk" },
  { title: "Telegram", detail: "Канал и связь", href: links.telegram, icon: Send, tone: "tg" },
  { title: "Instagram", detail: "Фото и видео работ", href: links.instagram, icon: Instagram, tone: "ig" },
  { title: "YouTube", detail: "Видео и тату-процесс", href: links.youtube, icon: Youtube, tone: "youtube" },
  { title: "RUTUBE", detail: "Видео и публикации", href: links.rutube, icon: Play, tone: "rutube" },
  { title: "INKPPL", detail: "Профиль и тату-портфолио", href: links.inkppl, icon: Globe2, tone: "inkppl" }
];

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } }
};

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const app = window.Telegram?.WebApp;
    app?.ready();
    app?.expand();
    app?.setHeaderColor?.("#09090c");
    app?.setBackgroundColor?.("#09090c");
  }, []);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText("Новосибирск, ул. Спартака, 5Б");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="card-app">
      <div className="ambient ambient-red" />
      <div className="ambient ambient-purple" />
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="RAMZES">RAMZES<span>.</span></a>
        <span className="topbar-tag"><i /> ТАТУ-МАСТЕР · НОВОСИБИРСК</span>
      </header>

      <section className="hero-card" id="home">
        <motion.div className="hero-content" initial="hidden" animate="visible" variants={rise}>
          <div className="eyebrow"><Sparkles size={13} /> НЕ ПРОСТО ТАТУИРОВКА. ТВОЯ ИСТОРИЯ.</div>
          <div className="monogram" aria-label="Логотип RAMZES"><img className="monogram-logo" src="/ramzes-logo.svg" alt="Логотип RAMZES" /></div>
          <h1>НЕ КОПИРУЙ.<br /><span>СОЗДАЙ СВОЁ.</span></h1>
          <p className="hero-subtitle">Татуировка — это больше, чем рисунок. Это твой характер, твоя история и то, что останется с тобой. Создадим эскиз, которого нет больше ни у кого.</p>
          <div className="hero-meta"><span>НОВОСИБИРСК</span><b /> <span>С 2019 ГОДА</span><b /> <span>1000+ КЛИЕНТОВ</span></div>
          <motion.a className="primary-cta" href={links.booking} target="_blank" rel="noreferrer" whileHover={{ y: -3, scale: 1.015 }} whileTap={{ scale: .98 }}>
            <CalendarCheck size={18} /> ЗАПИСАТЬСЯ ОНЛАЙН <ArrowUpRight size={17} />
          </motion.a>
          <p className="cta-note">Твоя идея заслуживает воплощения. Начни с записи.</p>
        </motion.div>
        <motion.div className="orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }} />
        <motion.div className="orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} />
        <div className="hero-index">RMZ / 001</div>
      </section>

      <motion.section className="section-block portfolio-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={rise}>
        <div className="section-label"><span>01</span> ПОРТФОЛИО</div>
        <p className="portfolio-intro">Хочешь увидеть мои работы?</p>
        <a className="portfolio-button" href={links.portfolio} target="_blank" rel="noreferrer">
          <Images size={21} />
          <span>СМОТРЕТЬ ПОРТФОЛИО</span>
          <ArrowUpRight size={20} />
        </a>
        <p className="portfolio-note">Реальные татуировки и индивидуальные проекты RAMZES — в альбоме VK.</p>
      </motion.section>

      <motion.section className="section-block" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={rise}>
        <div className="section-label"><span>02</span> БУДЬ БЛИЖЕ К RAMZES</div>
        <div className="social-grid">
          {socials.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a className={`social-card ${item.tone}`} href={item.href} target="_blank" rel="noreferrer" key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07, duration: .45 }} whileTap={{ scale: .97 }}>
                <span className="social-icon"><Icon size={20} /></span>
                <span className="social-text"><strong>{item.title}</strong><small>{item.detail}</small></span>
                <ArrowUpRight size={16} className="social-arrow" />
              </motion.a>
            );
          })}
        </div>
        <a className="secondary-link" href={links.vkMessage} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Написать мастеру напрямую <ArrowUpRight size={15} /></a>
        <button className="secondary-link phone-trigger" type="button" aria-expanded={contactOpen} onClick={() => setContactOpen((open) => !open)}><Phone size={16} /> 8 996 381-50-03 <span>{contactOpen ? "ЗАКРЫТЬ" : "ВЫБРАТЬ СПОСОБ СВЯЗИ"}</span></button>
        {contactOpen && <div className="contact-options">
          <a className="contact-option whatsapp" href="https://wa.me/79963815003" target="_blank" rel="noreferrer"><MessageCircle size={19} /><span><strong>WhatsApp</strong><small>Открыть чат по номеру</small></span><ArrowUpRight size={16} /></a>
          <a className="contact-option max" href="https://max.ru/u/f9LHodD0cOICrPG837Obsw6wXHxQW8Vdh0u5bN2g3r-OAcDL2QsWLpvDNo4" target="_blank" rel="noreferrer"><MessageCircle size={19} /><span><strong>MAX</strong><small>Открыть профиль RAMZES</small></span><ArrowUpRight size={16} /></a>
          <a className="contact-option call" href={links.phone}><Phone size={19} /><span><strong>Позвонить</strong><small>Набрать 8 996 381-50-03</small></span><ArrowUpRight size={16} /></a>
        </div>}
      </motion.section>

      <motion.section className="section-block map-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={rise}>
        <div className="section-label"><span>03</span> ВАЖНО ДОВЕРЯТЬ ТОМУ, КТО ОСТАНЕТСЯ С ТОБОЙ</div>
        <div className="map-address">
          <div className="pin"><MapPin size={19} /></div>
          <div><strong>RAMZES · ул. Спартака, 5Б</strong><small>Новосибирск · Приём по записи</small></div>
          <button type="button" onClick={copyAddress} aria-label="Скопировать адрес">{copied ? "СКОПИРОВАНО" : "КОПИРОВАТЬ"}</button>
        </div>
        <div className="map-grid">
          <a className="map-button yandex" href={links.yandex} target="_blank" rel="noreferrer"><span className="map-brand">Я</span><span><strong>Яндекс Карты</strong><small>Карточка, маршрут и отзывы</small></span><ExternalLink size={16} /></a>
          <a className="map-button gis" href={links.twoGis} target="_blank" rel="noreferrer"><span className="map-brand">2ГИС</span><span><strong>2ГИС</strong><small>Карточка, маршрут и отзывы</small></span><ExternalLink size={16} /></a>
        </div>
        <p className="review-hint"><Star size={13} /> Открой карточку RAMZES на карте, чтобы посмотреть отзывы или оставить свой.</p>
      </motion.section>

      <motion.section className="section-block executor-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={rise}>
        <div className="section-label"><span>05</span> ИНФОРМАЦИЯ ОБ ИСПОЛНИТЕЛЕ</div>
        <div className="executor-card">
          <div className="executor-heading">
            <strong>Долженко Роман Юрьевич</strong>
            <span>Тату-мастер RAMZES · Самозанятый (НПД)</span>
          </div>
          <div className="executor-details">
            <div><small>АДРЕС ОКАЗАНИЯ УСЛУГ</small><span>г. Новосибирск, ул. Спартака, 5Б</span></div>
            <div><small>ГРАФИК РАБОТЫ</small><span>Ежедневно, 7 дней в неделю · 11:00–21:00</span></div>
            <div><small>ТЕЛЕФОН</small><a href={links.phone}>8 996 381-50-03</a></div>
            <div><small>ЭЛЕКТРОННАЯ ПОЧТА</small><a href="mailto:Necrofans89@gmail.com">Necrofans89@gmail.com</a></div>
          </div>
        </div>
      </motion.section>

      <motion.section className="booking-strip" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} variants={rise}>
        <div><span className="section-label"><span>04</span> ХВАТИТ ОТКЛАДЫВАТЬ СВОЮ ИДЕЮ</span><h2>Представь её<br />на своей коже.</h2><p>Расскажи, что хочешь выразить. Вместе превратим задумку в индивидуальный эскиз и подберём время.</p></div>
        <a href={links.booking} target="_blank" rel="noreferrer" className="bottom-cta">ХОЧУ СВОЮ ТАТУИРОВКУ <ArrowUpRight size={17} /></a>
      </motion.section>

      <footer className="app-footer">
        <a className="wordmark" href="#home">RAMZES<span>.</span></a>
        <span>© {new Date().getFullYear()} · ТАТУ-МАСТЕР</span>
        <span>НОВОСИБИРСК</span>
      </footer>
    </main>
  );
}
