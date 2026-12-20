"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, CalendarCheck, Images, Instagram, Send, Users,
  MapPin, MapPinned, MessageCircle, Sparkles, ExternalLink, Star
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
  booking: "https://inkpeople.github.io/tattoo-manager-v2/?v=103",
  vk: "https://vk.ru/tattoo.novosib",
  vkMessage: "https://vk.me/blacktattoo54",
  telegram: "https://t.me/ramzestattoo54",
  instagram: "https://www.instagram.com/ramzestattooer/",
  max: "https://max.ru/u/f9LHodD0cOIQNAuaMQf1XDGOKm9TQ6jNOLhGt8kIIw5-ARlMFzqdvWeQa98",
  portfolio: "https://inkppl.com/user/ramzes",
  yandex: "https://yandex.ru/maps/?text=Новосибирск%2C%20улица%20Спартака%2C%205Б",
  twoGis: "https://2gis.ru/novosibirsk/search/Спартака%205Б"
};

const socials = [
  { title: "ВКонтакте", detail: "Сообщество и новости", href: links.vk, icon: Users, tone: "vk" },
  { title: "Telegram", detail: "Канал и связь", href: links.telegram, icon: Send, tone: "tg" },
  { title: "Instagram", detail: "Фото и видео работ", href: links.instagram, icon: Instagram, tone: "ig" },
  { title: "MAX", detail: "Написать мастеру", href: links.max, icon: MessageCircle, tone: "max" }
];

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

export default function Home() {
  const [copied, setCopied] = useState(false);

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
        <span className="topbar-tag"><i /> TATTOO ARTIST · NOVOSIBIRSK</span>
      </header>

      <section className="hero-card" id="home">
        <motion.div className="hero-content" initial="hidden" animate="visible" variants={rise}>
          <div className="eyebrow"><Sparkles size={13} /> PERSONAL TATTOO EXPERIENCE</div>
          <div className="monogram" aria-hidden="true">R<span>.</span></div>
          <h1>ТВОЯ ИДЕЯ.<br /><span>ТВОЯ КОЖА.</span></h1>
          <p className="hero-subtitle">Авторские татуировки и индивидуальные эскизы.</p>
          <div className="hero-meta"><span>НОВОСИБИРСК</span><b /> <span>С 2019 ГОДА</span><b /> <span>1000+ КЛИЕНТОВ</span></div>
          <motion.a className="primary-cta" href={links.booking} target="_blank" rel="noreferrer" whileHover={{ y: -3, scale: 1.015 }} whileTap={{ scale: .98 }}>
            <CalendarCheck size={18} /> ЗАПИСАТЬСЯ ОНЛАЙН <ArrowUpRight size={17} />
          </motion.a>
          <p className="cta-note">Открыть запись через Tattoo Manager</p>
        </motion.div>
        <motion.div className="orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }} />
        <motion.div className="orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} />
        <div className="hero-index">RMZ / 001</div>
      </section>

      <motion.section className="section-block" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={rise}>
        <div className="section-label"><span>01</span> МОИ РАБОТЫ</div>
        <a className="feature-link" href={links.portfolio} target="_blank" rel="noreferrer">
          <div className="feature-icon"><Images size={22} /></div>
          <div className="feature-copy"><strong>Портфолио RAMZES</strong><small>Реальные работы, стили и проекты</small></div>
          <ArrowUpRight size={19} />
        </a>
      </motion.section>

      <motion.section className="section-block" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={rise}>
        <div className="section-label"><span>02</span> СОЦИАЛЬНЫЕ СЕТИ</div>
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
      </motion.section>

      <motion.section className="section-block map-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={rise}>
        <div className="section-label"><span>03</span> КАРТЫ И ОТЗЫВЫ</div>
        <div className="map-address">
          <div className="pin"><MapPin size={19} /></div>
          <div><strong>Новосибирск, ул. Спартака, 5Б</strong><small>Приём по предварительной записи</small></div>
          <button type="button" onClick={copyAddress} aria-label="Скопировать адрес">{copied ? "СКОПИРОВАНО" : "КОПИРОВАТЬ"}</button>
        </div>
        <div className="map-grid">
          <a className="map-button yandex" href={links.yandex} target="_blank" rel="noreferrer"><span className="map-brand">Я</span><span><strong>Яндекс Карты</strong><small>Адрес и маршрут</small></span><ExternalLink size={16} /></a>
          <a className="map-button gis" href={links.twoGis} target="_blank" rel="noreferrer"><span className="map-brand">2ГИС</span><span><strong>2ГИС</strong><small>Адрес и маршрут</small></span><ExternalLink size={16} /></a>
        </div>
        <p className="review-hint"><Star size={13} /> После открытия карточки места можно посмотреть отзывы и оставить свой.</p>
      </motion.section>

      <motion.section className="booking-strip" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} variants={rise}>
        <div><span className="section-label"><span>04</span> СЛЕДУЮЩИЙ ШАГ</span><h2>Готов воплотить<br />свою идею?</h2><p>Выбери удобное время и оставь заявку онлайн.</p></div>
        <a href={links.booking} target="_blank" rel="noreferrer" className="bottom-cta">ПЕРЕЙТИ К ЗАПИСИ <ArrowUpRight size={17} /></a>
      </motion.section>

      <footer className="app-footer">
        <a className="wordmark" href="#home">RAMZES<span>.</span></a>
        <span>© {new Date().getFullYear()} · TATTOO ARTIST</span>
        <span>НОВОСИБИРСК</span>
      </footer>
    </main>
  );
}
