export type Language = 'en' | 'fr' | 'ar'

export const translations = {
    en: {
        overview: 'Overview', learning: 'Learning Path', brain: 'Brain Explorer', lab: 'Neuro Lab', quiz: 'Knowledge Check', dictionary: 'Dictionary',
        laboratory: 'Learning laboratory', light: 'Light mode', dark: 'Dark mode', start: 'Start Learning', explore: 'Explore the brain',
        headline1: 'Understand the Brain.', headline2: 'Discover the Mind.', intro: 'Explore the science behind thought, memory, emotion and behavior through structured lessons and interactive experiments.',
        journey: 'YOUR JOURNEY', foundations: 'Begin with the foundations', curriculum: 'View curriculum', modules: 'Learning modules', lessons: 'Core lessons', curiosity: 'Curiosity',
        structure: 'Explore the structure', structureText: 'Map major regions and understand what each system contributes.', communication: 'Understand communication', communicationText: 'Follow signals across neurons and discover neural networks.', apply: 'Apply what you learn', applyText: 'Complete checks, experiments and memory exercises.',
        dashboard: 'Learning dashboard', continue: 'Continue learning', didyou: 'DID YOU KNOW?', milestones: 'MILESTONES', roadmap: 'Your learning roadmap', overviewLabel: 'MY LAB',
    },
    fr: {
        overview: 'Vue d’ensemble', learning: 'Parcours', brain: 'Explorateur du cerveau', lab: 'Laboratoire', quiz: 'Évaluation', dictionary: 'Dictionnaire',
        laboratory: 'Laboratoire d’apprentissage', light: 'Mode clair', dark: 'Mode sombre', start: 'Commencer', explore: 'Explorer le cerveau',
        headline1: 'Comprendre le cerveau.', headline2: 'Découvrir l’esprit.', intro: 'Explorez la science de la pensée, de la mémoire, des émotions et du comportement à travers des leçons structurées et des expériences interactives.',
        journey: 'VOTRE PARCOURS', foundations: 'Commencer par les bases', curriculum: 'Voir le programme', modules: 'Modules d’apprentissage', lessons: 'Leçons principales', curiosity: 'Curiosité',
        structure: 'Explorer la structure', structureText: 'Repérez les grandes régions et découvrez la contribution de chaque système.', communication: 'Comprendre la communication', communicationText: 'Suivez les signaux des neurones et découvrez les réseaux neuronaux.', apply: 'Appliquer vos connaissances', applyText: 'Répondez à des contrôles et réalisez des exercices interactifs.',
        dashboard: 'Tableau d’apprentissage', continue: 'Continuer', didyou: 'LE SAVIEZ-VOUS ?', milestones: 'JALONS', roadmap: 'Votre feuille de route', overviewLabel: 'MON LABO',
    },
    ar: {
        overview: 'نظرة عامة', learning: 'مسار التعلم', brain: 'مستكشف الدماغ', lab: 'المختبر', quiz: 'اختبار المعرفة', dictionary: 'القاموس',
        laboratory: 'مختبر التعلم', light: 'الوضع الفاتح', dark: 'الوضع الداكن', start: 'ابدأ التعلم', explore: 'استكشف الدماغ',
        headline1: 'افهم الدماغ.', headline2: 'اكتشف العقل.', intro: 'استكشف علم الفكر والذاكرة والعاطفة والسلوك من خلال دروس منظّمة وتجارب تفاعلية.',
        journey: 'رحلتك', foundations: 'ابدأ بالأساسيات', curriculum: 'عرض المنهج', modules: 'وحدات التعلم', lessons: 'دروس أساسية', curiosity: 'فضول',
        structure: 'استكشف البنية', structureText: 'تعرف على المناطق الرئيسية ودور كل نظام فيها.', communication: 'افهم التواصل', communicationText: 'تتبع إشارات الخلايا العصبية واكتشف الشبكات العصبية.', apply: 'طبّق ما تعلمته', applyText: 'أجِب عن اختبارات قصيرة ونفّذ تمارين تفاعلية.',
        dashboard: 'لوحة التعلم', continue: 'متابعة التعلم', didyou: 'هل تعلم؟', milestones: 'محطات التقدم', roadmap: 'خريطة التعلم', overviewLabel: 'مختبري',
    }
} as const

export type TranslationKey = keyof typeof translations.en
export const translate = (language: Language, key: TranslationKey) => translations[language][key]
