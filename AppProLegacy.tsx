import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Brain as BrainIcon, Home, BookOpen, FlaskConical, Trophy, Search, Moon, Sun, ChevronRight, Zap } from 'lucide-react'
import { modules } from './data/curriculum'
import { useProgressStore } from './store/progressStore'
import { t, type Locale, type TranslationKey } from './i18n/messages'
import './AppPro.css'
import { Brain } from './pages/Brain'
import { Dashboard } from './pages/Dashboard'
import { Glossary } from './pages/Glossary'
import { Lab } from './pages/Lab'
import { Landing } from './pages/Landing'
import { Learning } from './pages/Learning'
import { Lesson } from './pages/Lesson'
import { Quiz } from './pages/Quiz'
import { Brain2 } from './pages/Brain2'
import { Lab2 } from './pages/Lab2'
import { Quiz2 } from './pages/Quiz2'
import { Glossary2 } from './pages/Glossary2'

const nav = [{ to: '/dashboard', key: 'overview', icon: Home }, { to: '/learning', key: 'learning', icon: BookOpen }, { to: '/brain', key: 'brain', icon: BrainIcon }, { to: '/lab', key: 'lab', icon: FlaskConical }, { to: '/quiz', key: 'quiz', icon: Trophy }, { to: '/glossary', key: 'glossary', icon: Search }] as const
const moduleTitles = { en: ['Foundations of Neuroscience', 'Brain Anatomy', 'Neurons and Neural Communication', 'Memory and Learning', 'Emotions and Behavior', 'Sleep and Consciousness', 'Neuroplasticity', 'Advanced Neuroscience'], fr: ['Fondements des neurosciences', 'Anatomie du cerveau', 'Neurones et communication neuronale', 'Mémoire et apprentissage', 'Émotions et comportement', 'Sommeil et conscience', 'Neuroplasticité', 'Neurosciences avancées'], ar: ['أسس علم الأعصاب', 'تشريح الدماغ', 'الخلايا العصبية والتواصل العصبي', 'الذاكرة والتعلم', 'العواطف والسلوك', 'النوم والوعي', 'المرونة العصبية', 'علم الأعصاب المتقدم'] }
const lessonTitles: { [id: string]: { en: string; fr: string; ar: string } } = {}

function useLocale() { const lang = useProgressStore(s => s.language) as Locale; return { locale: lang, tx: (key: TranslationKey) => t(lang, key) } }

function Layout() { const [menu, setMenu] = useState(false); const { theme, setTheme, language, setLanguage } = useProgressStore(); const locale = language as Locale; const tx = (key: TranslationKey) => t(locale, key); useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.lang = locale; document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr' }, [theme, locale]); return <div className="app-shell"><aside className={menu ? 'sidebar open' : 'sidebar'}><NavLink to="/" className="brand" onClick={() => setMenu(false)}><div className="brand-mark"><BrainIcon size={22} /></div><span>{locale === 'ar' ? 'مَختبر العصَب' : locale === 'fr' ? 'NeuroLab' : 'NeuroLab'}</span></NavLink><nav>{nav.map(({ to, key, icon: Icon }) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setMenu(false)}><Icon size={18} /><span>{tx(key)}</span></NavLink>)}</nav><div className="sidebar-bottom"><label className="language-select"><span>{tx(locale === 'ar' ? 'light' : 'light')}</span><select value={locale} onChange={e => setLanguage(e.target.value)} aria-label={locale === 'ar' ? 'اختر اللغة' : locale === 'fr' ? 'Choisir la langue' : 'Select language'}><option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option></select></label><button className="theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}<span>{theme === 'dark' ? tx('light') : tx('dark')}</span></button></div></aside>{menu && <button className="backdrop" aria-label="Close menu" onClick={() => setMenu(false)} />}<main><header className="topbar"><button className="mobile-menu" aria-label="Menu" onClick={() => setMenu(v => !v)}>{menu ? <X size={20} /> : <Menu size={20} />}</button><div className="status-pill"><span className="pulse-dot" />{tx('laboratory')}</div><TopbarProgress /></header><div className="page"><Routes><Route path="/" element={<Landing />} /><Route path="/dashboard" element={<Dashboard />} /><Route path="/learning/*" element={<Learning />} /><Route path="/lesson/:lessonId" element={<Lesson />} /><Route path="/brain" element={<Brain2 />} /><Route path="/lab" element={<Lab2 />} /><Route path="/quiz" element={<Quiz2 />} /><Route path="/glossary" element={<Glossary2 />} /></Routes></div></main></div> }
function TopbarProgress() { const xp = useProgressStore(s => s.xp); return <div className="xp"><Zap size={15} /><strong>{xp}</strong><span>XP</span></div> }

export default function App() { return <BrowserRouter><Layout /></BrowserRouter> }