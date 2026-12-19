import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, Award, Brain, ChevronRight, FlaskConical, Home, Moon, Search, Sun, Trophy, Zap, BookOpen, Clock3, Target, CheckCircle2, Layers3, Menu, X, RotateCcw, Play, Pause } from 'lucide-react'
import { glossarySeed, modules } from './data/curriculum'
import { useProgressStore } from './store/progressStore'
import './App.css'

const navItems = [
  { to: '/dashboard', label: 'nav.overview', icon: Home }, { to: '/learning', label: 'nav.learningPath', icon: BookOpen },
  { to: '/brain', label: 'nav.brainExplorer', icon: Brain }, { to: '/lab', label: 'nav.neuroLab', icon: FlaskConical },
  { to: '/quiz', label: 'nav.knowledgeCheck', icon: Trophy }, { to: '/glossary', label: 'nav.dictionary', icon: Search },
]

function Layout() {
  const [menu, setMenu] = useState(false)
  const { theme, setTheme } = useProgressStore()
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  return <div className="app-shell">
    <aside className={menu ? 'sidebar open' : 'sidebar'}>
      <NavLink className="brand" to="/"><div className="brand-mark"><Brain size={22} /></div><span>NeuroLab</span></NavLink>
      <nav>{navItems.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setMenu(false)}><Icon size={18} /><span>{label}</span></NavLink>)}</nav>
      <div className="sidebar-bottom">
        <button className="theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}<span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span></button>
        <div className="language-selector">
          <select className="language-dropdown" onChange={e => i18n.changeLanguage(e.target.value)} defaultValue="en">
            <option value="en">EN</option>
            <option value="es">ES</option>
          </select>
        </div>
      </div>
    </aside>
    {menu && <button className="backdrop" aria-label="Close menu" onClick={() => setMenu(false)} />}
    <main><header className="topbar"><button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMenu(v => !v)}>{menu ? <X /> : <Menu />}</button><div className="status-pill"><span className="pulse-dot" />{t('topbar.label')}</div><TopbarProgress /></header><div className="page"><AnimatePresence mode="wait"><Routes><Route path="/" element={<Landing />} /><Route path="/dashboard" element={<Dashboard />} /><Route path="/learning" element={<Learning />} /><Route path="/lesson/:lessonId" element={<LessonPage />} /><Route path="/brain" element={<BrainExplorer />} /><Route path="/lab" element={<Laboratory />} /><Route path="/quiz" element={<Quiz />} /><Route path="/glossary" element={<Glossary />} /></Routes></AnimatePresence></div></main>
  </div>
}

function TopbarProgress() { const xp = useProgressStore(s => s.xp); return <div className="xp"><Zap size={15} /><strong>{xp}</strong><span>XP</span></div> }

function Landing() {
  const navigate = useNavigate(); return <motion.section className="landing page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <div className="hero-grid"><div className="hero-copy"><div className="eyebrow"><span />Aprendizaje interactivo de neurociencia</div><h1>{t('landing.hero.title.part1')}<br /><em>{t('landing.hero.title.part2')}</em></h1><p>{t('landing.hero.description')}</p><div className="hero-actions"><button className="primary" onClick={() => navigate('/learning')}>{t('landing.hero.actions.start')} <ChevronRight size={18} /></button><button className="secondary" onClick={() => navigate('/brain')}><Brain size={18} /> {t('landing.hero.actions.explore')}</button></div><div className="hero-metrics"><div><strong>8</strong><span>Módulos de aprendizaje</span></div><div><strong>32+</strong><span>Lecciones básicas</span></div><div><strong>∞</strong><span>Curiosidad</span></div></div></div>
      <div className="brain-stage"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="brain-visual"><div className="brain-half left" /><div className="brain-half right" /><i /><i /><i /><i /></div><div className="hotspot h1">Corteza</div><div className="hotspot h2">Hipocampo</div><div className="hotspot h3">Cerebelo</div></div></div>
    <div className="featured-head"><div><span className="section-kicker">TU VIAJE</span><h2>Comienza con los fundamentos</h2></div><button className="text-button" onClick={() => navigate('/learning')}>Ver currículo <ChevronRight size={16} /></button></div>
    <div className="feature-grid"><Feature icon={Layers3} no="01" title="Explora la estructura" text="Mapea las regiones principales y entiende qué contribuye cada sistema." /><Feature icon={Activity} no="02" title="Entiende la comunicación" text="Sigue las señales a través de las neuronas y descubre las redes neuronales." /><Feature icon={Trophy} no="03" title="Aplica lo que aprendes" text="Completa verificaciones, experimentos y ejercicios de memoria." /></div>
    <div className="science-insight-strip">
      <div className="insight">
        <h3>¿Sabías que...?</h3>
        <p>El cerebro humano tiene aproximadamente 86 mil millones de neuronas, y cada una de ellas puede formar miles de conexiones con otras neuronas.</p>
      </div>
    </div>
  </motion.section>
}

function Feature({ icon: Icon, no, title, text }: { icon: any; no: string; title: string; text: string }) { return <motion.div className="feature-card" whileHover={{ y: -5 }}><div className="feature-top"><span>{no}</span><Icon /></div><h3>{title}</h3><p>{text}</p></motion.div> }

function Dashboard() {
  const s = useProgressStore(); const completed = s.completedLessons.length; const percent = Math.round(completed / (modules.reduce((n, m) => n + m.lessons.length, 0)) * 100); const all = modules.flatMap(m => m.lessons); const next = all.find(l => !s.completedLessons.includes(l.id));
  return <motion.section className="page-enter" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><div className="page-heading"><div><span className="section-kicker">MI LABORATORIO</span><h1>Tablero de aprendizaje</h1></div><button className="primary compact" onClick={() => window.location.assign(next ? `/lesson/${next.id}` : '/learning')}>Continuar aprendiendo</button></div>
    <div className="stats-grid"><Stat icon={Target} label="Progreso general" value={`${percent}%`} foot={`${completed} lecciones completadas`} /><Stat icon={Zap} label="Experiencia" value={`${s.xp} XP`} foot="Por aprendizajes completados" /><Stat icon={Clock3} label="Tiempo de estudio" value={`${s.studyMinutes} min`} foot="Total registrado" /><Stat icon={Award} label="Racha de aprendizaje" value={`${s.streak} días`} foot="Meta diaria: 20 min" /></div>
    <div className="dashboard-grid"><div className="panel continue-panel"><div className="panel-heading"><div><span>CONTINUAR APRENDIENDO</span><h2>{next?.title || 'Currículo completo'}</h2></div>{next && <div className="round-progress"><span>{percent}%</span></div>}</div>{next ? <><p className="muted">Introducción a la neurociencia · {next.duration}</p><button className="secondary" onClick={() => window.location.assign(`/lesson/${next.id}`)}>Reanudar lección <ChevronRight size={16} /></button></> : <p className="muted">Has completado las lecciones estructuradas disponibles.</p>}</div>
      <div className="panel fact-panel"><span className="section-kicker">¿SABÍAS QUE?</span><blockquote>“El cerebro adulto contiene decenas de miles de millones de neuronas, con muchas más células de soporte de las que mencionan a menudo las estimaciones simplificadas populares.”</blockquote><p>Ciencia establecida · usa el diccionario para términos clave</p></div></div>
    <div className="panel milestone-panel"><div className="panel-heading"><div><span>MARCADORES</span><h2>Tu hoja de ruta de aprendizaje</h2></div></div><div className="roadmap">{modules.slice(0, 5).map((m, i) => <div className="roadmap-step" key={m.id}><div className={i === 0 ? 'node active' : 'node'}>{i === 0 ? <Play size={14} /> : i + 1}</div><strong>{m.title}</strong><span>{m.lessons.length} lecciones</span></div>)}</div></div>
  </motion.section>
}

function Stat({ icon: Icon, label, value, foot }: { icon: any; label: string; value: string; foot: string }) { return <div className="stat-card"><div className="stat-icon"><Icon size={18} /></div><span>{label}</span><strong>{value}</strong><small>{foot}</small></div> }

function Learning() { const s = useProgressStore(); return <motion.section className="page-enter" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><div className="page-heading"><div><span className="section-kicker">CURRÍCULO</span><h1>Ruta de aprendizaje</h1></div></div><div className="module-list">{modules.map(m => { const done = m.lessons.filter(l => s.completedLessons.includes(l.id)).length; return <div className="module-card" key={m.id}><div className="module-number">{m.number}</div><div className="module-main"><div className="module-title"><h2>{m.title}</h2><span>{done}/{m.lessons.length} completadas</span></div><p>{m.description}</p><div className="lesson-row">{m.lessons.map((l, j) => <button key={l.id} className={s.completedLessons.includes(l.id) ? 'lesson-chip complete' : 'lesson-chip'} onClick={() => window.location.assign(`/lesson/${l.id}`)}><span>{j + 1}</span><div><strong>{l.title}</strong><small>{l.duration}</small></div>{s.completedLessons.includes(l.id) && <CheckCircle2 size={16} />}</button>)}</div></div></div> })}</div></motion.section> }

function LessonPage() {
  const { lessonId } = useParams();
  const lesson = modules.flatMap((m) => m.lessons).find((l) => l.id === lessonId);
  const s = useProgressStore();
  if (!lesson) return <div className="panel"><h1>Lección no encontrada</h1></div>

  const isCompleted = s.completedLessons.includes(lesson.id);
  const [answer, setAnswer] = useState<number | null>(null);
  const intro = lesson.title.toLowerCase().includes('neuroscience')
    ? 'La neurociencia es el estudio de los sistemas nerviosos, desde las moléculas y células hasta los circuitos, el comportamiento y la experiencia mental.'
    : 'Esta lección introduce una idea fundamental de manera gradual: comienza con un concepto claro, conéctalo a un ejemplo familiar y luego añade detalles científicos.';

  return (
    <motion.article className="lesson-page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="lesson-crumb">RUTA DE APRENDIZAJE / {lesson.title}</div>
      <h1>{lesson.title}</h1>
      <div className="objective">
        <Target size={18} />
        <div>
          <span>OBJETIVO DE APRENDIZAJE</span>
          <p>Explicar la idea central en un lenguaje simple y reconocer un ejemplo en la vida diaria.</p>
        </div>
      </div>
      <div className="lesson-layout">
        <div className="lesson-content">
          <section>
            <span className="section-kicker">INTRODUCCIÓN</span>
            <h2>Comienza con la visión general</h2>
            <p>{intro}</p>
          </section>
          <section>
            <span className="section-kicker">CÓMO PENSAR EN ESTO</span>
            <h2>Idea simple, luego detalle científico</h2>
            <p>Piensa en el sistema nervioso como una red coordinada en lugar de un único "controlador del cerebro". Las neuronas y las células gliales interactúan en circuitos, y los circuitos intercambian información con el cuerpo y el entorno.</p>
            <div className="analogy">
              <strong>Analogía</strong>
              <p>Una red puede coordinar muchas conexiones locales sin que un cable central lleve cada instrucción. Un circuito neural distribuye el procesamiento a través de regiones conectadas.</p>
            </div>
          </section>
          <section>
            <span className="section-kicker">EJEMPLO DE LA VIDA REAL</span>
            <h2>Donde aparece</h2>
            <p>Cuando aprendes una ruta, tu cerebro integra información visual, memoria, atención y planificación motora a través de múltiples sistemas. Ninguna región del cerebro trabaja en aislamiento.</p>
          </section>
          <section>
            <span className="section-kicker">VOCABULARIO</span>
            <div className="vocab-grid">
              <button onClick={() => window.location.assign('/glossary')}>
                <strong>Neurona</strong>
                <span>Celular especializada en la señalización de información</span>
              </button>
              <button onClick={() => window.location.assign('/glossary')}>
                <strong>Sinapsis</strong>
                <span>Sitio de comunicación entre células</span>
              </button>
            </div>
          </section>
          <section>
            <h2>¿Por qué es importante?</h2>
            <p>Entender la distinción entre explicaciones populares y mecanismos establecidos te ayuda a interpretar cuidadosamente las afirmaciones relacionadas con el cerebro.</p>
          </section>
          <section className="knowledge-check">
            <span className="section-kicker">EVALUACIÓN DE CONOCIMIENTOS</span>
            <h2>¿Cuál afirmación es más precisa?</h2>
            {['El cerebro funciona a través de un único centro de control', 'El comportamiento surge de sistemas neuronales interactuantes', 'Las neuronas envían solo mensajes eléctricos sin comunicación química'].map((x, i) => (
              <button key={x} onClick={() => setAnswer(i)} className={answer === i ? (i === 1 ? 'correct' : 'incorrect') : 'answer'}>
                {x}
              </button>
            ))}
            {answer !== null && <p className="answer-result">{answer === 1 ? 'Correcto. Los sistemas neuronales interactúan a través de niveles; la señalización química es esencial en la mayoría de las sinapsis.' : 'No es así. Revisa la idea de que el cerebro utiliza redes interactivas.'}</p>}
          </section>
          <section>
            <span className="section-kicker">PUNTOS CLAVE</span>
            <ul className="takeaways">
              <li>El sistema nervioso opera a través de sistemas conectados, no de órganos aislados.</li>
              <li>El vocabulario científico hace que las explicaciones sean más precisas.</li>
              <li>Los diagramas educativos simplifican procesos que involucran muchas variables.</li>
            </ul>
          </section>
          <section>
            <span className="section-kicker">CONTEXTO CIENTÍFICO</span>
            <p>Esta lección se basa en conceptos fundamentales de neurociencia. Para una comprensión más profunda, considera explorar los siguientes temas:</p>
            <ul>
              <li><strong>Neuroanatomía:</strong> Estructura y organización del sistema nervioso.</li>
              <li><strong>Neurofisiología:</strong> Funciones y mecanismos de las células nerviosas.</li>
              <li><strong>Redes neuronales:</strong> Cómo las neuronas interactúan en circuitos.</li>
              <li><strong>Plasticidad cerebral:</strong> Cambios en el cerebro como resultado de la experiencia.</li>
            </ul>
            <p>Estos conceptos proporcionan una base para entender cómo se producen el aprendizaje y la memoria, y cómo se pueden ver afectados por diversas condiciones.</p>
          </section>
        </div>
        <aside className="lesson-aside">
          <div className="panel">
            <span>TUS NOTAS</span>
            <textarea value={s.notes[lesson.id] || ''} onChange={e => s.saveNote(lesson.id, e.target.value)} placeholder="Escribe un concepto que quieras recordar..." />
            <button className="secondary full" onClick={() => s.completeLesson(lesson.id)}>
              {isCompleted ? <><CheckCircle2 size={16} /> Completado</> : <><CheckCircle2 size={16} /> Marcar como completado</>}
            </button>
          </div>
        </aside>
      </div>
    </motion.article>
  );
}

function BrainExplorer() {
  const [selected, setSelected] = useState('Prefrontal cortex')
  const regions: Record<string, { location: string; functions: string; fact: string }> = {
    'Prefrontal cortex': { location: 'Anterior frontal lobe', functions: 'Planning, working memory, inhibitory control and flexible behavior.', fact: 'It is part of a distributed control system rather than a single executive organ.' },
    Hippocampus: { location: 'Medial temporal lobe', functions: 'Contributes to memory formation and spatial navigation.', fact: 'Its name comes from its approximate resemblance to a seahorse.' },
    Amygdala: { location: 'Medial temporal lobe', functions: 'Detects emotionally significant events and supports threat-related learning.', fact: 'It participates in many emotions, not only fear.' },
    Cerebellum: { location: 'Behind the brainstem', functions: 'Coordinates movement, timing and some forms of learning.', fact: 'It contains a large proportion of the brain’s neurons.' },
    Brainstem: { location: 'Base of the brain', functions: 'Regulates essential autonomic functions and relays signals.', fact: 'Core structures operate continuously across waking and sleep.' },
  }
  return <motion.section className="page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><div className="page-heading"><div><span className="section-kicker">ATLAS INTERACTIVO</span><h1>Brain explorer</h1></div><button className="secondary compact" onClick={() => setSelected('Prefrontal cortex')}><RotateCcw size={16} /> Reset view</button></div><div className="brain-layout"><div className="brain-canvas"><div className="explorer-grid" /><div className="stylized-brain"><div className="hemisphere left" /><div className="hemisphere right" /><div className="brain-core" /></div>{Object.keys(regions).map((r, i) => <button key={r} aria-label={`Select ${r}`} className={`brain-hotspot bh${i + 1} ${selected === r ? 'selected' : ''}`} onClick={() => setSelected(r)}><span /></button>)}<div className="canvas-note">Prototype illustration · not an anatomical model</div></div><aside className="region-panel"><span className="section-kicker">REGIÓN SELECCIONADA</span><h2>{selected}</h2><label>UBICACIÓN</label><p>{regions[selected].location}</p><label>FUNCIONES</label><p>{regions[selected].functions}</p><label>DATOS INTERESANTES</label><p>{regions[selected].fact}</p></aside></div></motion.section>
}

function Laboratory() {
  const [tab, setTab] = useState('Neuron'); const [running, setRunning] = useState(false); const [strength, setStrength] = useState(1)
  const tabs = ['Neuron', 'Synapse', 'Memory', 'Plasticity', 'Sleep']
  return <motion.section className="page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><div className="page-heading"><div><span className="section-kicker">CENTRO DE SIMULACIÓN</span><h1>Neuroscience laboratory</h1></div></div><div className="lab-tabs">{tabs.map(t => <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>)}</div><div className="lab-layout"><div className="lab-simulator"><LabVisual tab={tab} running={running} strength={strength} /><button className="primary" onClick={() => tab === 'Plasticity' ? setStrength(v => Math.min(5, v + 1)) : setRunning(v => !v)}>{tab === 'Plasticity' ? 'Fortalecer red' : running ? <><Pause size={16} /> Pausar simulación</> : <><Play size={16} /> Ejecutar simulación</>}</button>{tab === 'Plasticity' && <button className="secondary compact" onClick={() => setStrength(1)}>Restablecer</button>}</div><div className="panel lab-info"><span className="section-kicker">EXPLICACIÓN CIENTÍFICA</span><LabExplanation tab={tab} /><p className="model-note">Simplified educational model — not a literal biological depiction or clinical tool.</p></div></div></motion.section>
}

function LabVisual({ tab, running, strength }: { tab: string; running: boolean; strength: number }) {
  if (tab === 'Neuron') return <div className="neuron-sim"><div className="dendrites">•••</div><div className="soma">N</div><div className="axon" /><div className={running ? 'signal moving' : 'signal'} /><div className="synapse-node" /></div>
  if (tab === 'Synapse') return <div className="synapse-sim"><div className="neuron-a">A</div><div className="vesicles"><i /><i /><i /><i /><i /></div><div className="gap" /><div className="neuron-b">B</div></div>
  if (tab === 'Memory') return <div className="memory-sim"><div><span>1</span><strong>Codificación</strong></div><b>→</b><div><span>2</span><strong>Consolidación</strong></div><b>→</b><div><span>3</span><strong>Recuperación</strong></div></div>
  if (tab === 'Plasticity') return <div className="plasticity-sim">{[1, 2, 3, 4, 5].map(i => <div key={i} className="network-node" style={{ left: `${12 + i * 17}%`, top: `${38 + (i % 2) * 20}%`, width: `${22 + strength * 4}px`, height: `${22 + strength * 4}px`, opacity: .35 + strength * .12 }} />)}</div>
  return <div className="sleep-sim"><svg viewBox="0 0 500 180"><path d="M0 150 C70 150 80 40 140 40 S210 145 270 145 S330 55 390 55 S440 145 500 145" fill="none" stroke="currentColor" strokeWidth="4" /><path d="M0 150 C70 150 80 40 140 40 S210 145 270 145 S330 55 390 55 S440 145 500 145 L500 180 L0 180 Z" fill="currentColor" opacity=".08" /></svg><div className="sleep-labels"><span>Despierto</span><span>N1</span><span>N2</span><span>Profundo</span><span>REM</span></div></div>
}

function LabExplanation({ tab }: { tab: string }) {
  const copy: Record<string, { title: string; text: string }> = { Neuron: { title: 'Propagación de señales', text: 'Las dendritas reciben entradas y el cuerpo celular las integra. Si se alcanza el umbral, los canales dependientes de voltaje pueden generar un potencial de acción que viaja a lo largo del axón.' }, Synapse: { title: 'Transmisión química', text: 'En una sinapsis química, las vesículas liberan neurotransmisores en el espacio sináptico. Los receptores en la célula objetivo producen entonces un cambio en su actividad.' }, Memory: { title: 'Un proceso dinámico', text: 'La codificación crea una representación inicial, la consolidación implica la estabilización a lo largo del tiempo, y la recuperación hace que la información almacenada sea accesible. Estas etapas no son archivos aislados.' }, Plasticity: { title: 'Actividad repetida', text: 'Las conexiones activas repetidamente pueden sufrir cambios en fuerza y estructura. El aprendizaje depende de muchas formas de plasticidad a través de diferentes escalas de tiempo.' }, Sleep: { title: 'Arquitectura del sueño', text: 'El sueño incluye etapas y ciclos recurrentes. La línea simplificada no debe interpretarse como un registro exacto o un horario universal.' } }
  return <><h2>{copy[tab].title}</h2><p>{copy[tab].text}</p></>
}

function Quiz() {
  const [i, setI] = useState(0); const [answer, setAnswer] = useState<number | null>(null); const s = useProgressStore()
  const qs = [{ q: '¿Cuál es el papel principal de una sinapsis?', opts: ['Almacenar ADN', 'Comunicar entre neuronas o células objetivo', 'Generar oxígeno', 'Reemplazar la médula espinal'], a: 1, e: 'Las sinapsis químicas y eléctricas proporcionan sitios especializados para la comunicación.' }, { q: 'El hipocampo es la única estructura involucrada en cada memoria.', opts: ['Verdadero', 'Falso'], a: 1, e: 'El hipocampo contribuye a algunas memorias, pero la memoria está distribuida a través de múltiples sistemas.' }, { q: 'La neuroplasticidad significa que el sistema nervioso puede cambiar con la experiencia.', opts: ['Verdadero', 'Falso'], a: 0, e: 'Los cambios neuronales pueden ocurrir a niveles moleculares, sinápticos, de circuito y de comportamiento.' }]
  const q = qs[i]
  return <motion.section className="page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><div className="page-heading"><div><span className="section-kicker">RECALL ACTIVO</span><h1>Knowledge check</h1></div><div className="quiz-progress">{i + 1} / {qs.length}</div></div><div className="quiz-layout"><div className="panel quiz-card"><span>QUESTION {i + 1}</span><h2>{q.q}</h2><div className="quiz-options">{q.opts.map((o, n) => <button key={o} className={answer === n ? (n === q.a ? 'correct' : 'incorrect') : ''} onClick={() => { if (answer === null) { setAnswer(n); if (n === q.a) s.setQuizScore(`q${i}`, 1) } }}>{o}</button>)}</div>{answer !== null && <div className="quiz-explanation"><strong>{answer === q.a ? 'Correcto' : 'Revisa este concepto'}</strong><p>{q.e}</p></div>}<div className="quiz-actions">{answer !== null && i < qs.length - 1 && <button className="primary" onClick={() => { setI(i + 1); setAnswer(null) }}>Siguiente pregunta <ChevronRight size={16} /></button>}{answer !== null && i === qs.length - 1 && <button className="primary" onClick={() => { setI(0); setAnswer(null) }}>Reiniciar cuestionario</button>}</div></div><aside className="panel review-panel"><h3>Respuestas incorrectas</h3><p>Utiliza la explicación para revisar. Espera, luego intenta la recuperación activa nuevamente más tarde.</p><button className="secondary full" onClick={() => { setI(0); setAnswer(null) }}><RotateCcw size={16} /> Revisar desde el inicio</button></aside></div></motion.section>
}

function Glossary() {
  const [query, setQuery] = useState(''); const [selected, setSelected] = useState(glossarySeed[0]); const terms = glossarySeed.filter(t => (t.term + t.simple).toLowerCase().includes(query.toLowerCase()))
  return <motion.section className="page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><div className="page-heading"><div><span className="section-kicker">REFERENCIA</span><h1>Neuroscience dictionary</h1></div></div><div className="glossary-search"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search a term or concept..." /></div><div className="glossary-layout"><div className="term-list">{terms.map(t => <button key={t.term} className={selected.term === t.term ? 'active' : ''} onClick={() => setSelected(t)}><strong>{t.term}</strong><span>{t.simple}</span></button>)}</div><article className="panel term-detail"><span className="section-kicker">TÉRMINO</span><h2>{selected.term}</h2><p className="simple-definition">{selected.simple}</p><label>EXPLICACIÓN CIENTÍFICA</label><p>{selected.detailed}</p><label>CONCEPTOS RELACIONADOS</label><div className="related">{selected.related.map(r => <span key={r}>{r}</span>)}</div><label>Ejemplo</label><p>{selected.example}</p></article></div></motion.section>
}

export default function App() { return <BrowserRouter><Layout /></BrowserRouter> }
