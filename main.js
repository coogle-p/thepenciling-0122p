const quoteDisplay = document.getElementById('quote-display');
const generateQuoteBtn = document.getElementById('generate-quote-btn');
const quoteForm = document.getElementById('quote-form');
const formStatus = document.getElementById('form-status');
const quoteInsight = document.getElementById('quote-insight');
const quotePrompt = document.getElementById('quote-prompt');
const topicTags = document.getElementById('topic-tags');
const languageSelect = document.getElementById('language-select');

const uiText = {
    ko: {
        "site-badge": "Philosophy Notes",
        "language-label": "언어",
        "hero-title": "철학자 명언 생성기",
        "hero-subtitle": "생각을 정리하고 삶을 단단하게 만드는 명언을 엄선해 제공합니다.\n오늘의 문장을 읽고, 짧은 해설과 실천 아이디어를 확인하세요.",
        "hero-cta-primary": "오늘의 명언 보기",
        "hero-cta-secondary": "명언 등록",
        "last-updated-label": "최종 업데이트",
        "meta-label-1": "큐레이션 기준",
        "meta-value-1": "중복 없는 명언과 맥락 중심 해설",
        "meta-label-2": "업데이트 주기",
        "meta-value-2": "매주 신규 문장 추가",
        "meta-label-3": "사용자 경험",
        "meta-value-3": "광고는 콘텐츠보다 뒤에 배치",
        "nav-summary": "한눈에 보기",
        "nav-quote": "오늘의 명언",
        "nav-about": "사이트 소개",
        "nav-insight": "해설",
        "nav-submit": "명언 등록",
        "nav-comments": "댓글",
        "section-summary-title": "한눈에 보기",
        "summary-1": "오늘의 명언과 해설, 실천 조언을 한 화면에서 제공합니다.",
        "summary-2": "철학자 소개, 생몰 연도, 사상 특징을 함께 제공합니다.",
        "summary-3": "명언은 중복 없이 큐레이션하며 주제별로 분류합니다.",
        "summary-4": "한국어·영어·일본어·프랑스어·스페인어를 지원합니다.",
        "section-quote-title": "오늘의 철학자 명언",
        "meta-insight-title": "해설",
        "meta-prompt-title": "오늘의 조언",
        "quote-helper": "새로운 문장이 필요할 때 버튼을 눌러보세요.",
        "section-about-title": "철학자 명언 생성기 소개",
        "section-about-body": "이 사이트는 고전과 현대 철학자의 명언을 수집하고, 맥락을 정리해 누구나 이해하기 쉽게 전달하는 것을 목표로 합니다.",
        "feature-1": "중복 없는 큐레이션: 같은 문장을 반복하지 않습니다.",
        "feature-2": "명확한 목적: 명언은 사유를 위한 출발점입니다.",
        "feature-3": "탐색 중심 구성: 핵심 문장과 해설을 한 화면에 제공합니다.",
        "section-guide-title": "이용 방법",
        "guide-1": "명언 뽑기 버튼을 눌러 오늘의 문장을 확인합니다.",
        "guide-2": "해설을 통해 문장의 맥락과 핵심 메시지를 이해합니다.",
        "guide-3": "오늘의 조언을 참고해 작은 실천으로 옮깁니다.",
        "guide-4": "필요하다면 명언 등록 폼으로 새로운 문장을 공유합니다.",
        "section-insight-title": "철학자 명언 해설",
        "section-insight-body": "명언을 읽고 끝내지 않도록, 사유를 확장하는 질문과 행동 제안을 함께 제공합니다.",
        "insight-card-1-title": "오늘의 질문",
        "insight-card-1-body": "이 문장을 내 삶의 상황에 적용한다면 무엇이 달라질까요?",
        "insight-card-2-title": "실천 아이디어",
        "insight-card-2-body": "하루에 한 가지 작은 행동으로 옮길 수 있는 방법을 적어보세요.",
        "insight-card-3-title": "추천 연결 읽기",
        "insight-card-3-body": "같은 주제를 다룬 다른 철학자의 관점을 비교해 보세요.",
        "section-criteria-title": "큐레이션 기준",
        "section-criteria-body": "문장의 출처와 맥락을 확인하고, 의미가 분명한 문장을 우선 수록합니다. 중복된 문장이나 과장된 표현은 제외하며, 사용자의 이해를 돕는 해설을 제공합니다.",
        "section-archive-title": "주제별 아카이브",
        "section-archive-body": "명언을 주제별로 정리해 두었습니다. 관심 주제를 골라 읽어보세요.",
        "archive-1-title": "삶과 실천",
        "archive-1-body": "일상에서 바로 적용할 수 있는 실천 중심의 문장 모음.",
        "archive-2-title": "자기 성찰",
        "archive-2-body": "나 자신과의 대화를 돕는 질문과 사유 중심의 문장 모음.",
        "archive-3-title": "관계와 공동체",
        "archive-3-body": "타인과의 관계를 이해하는 데 도움이 되는 문장 모음.",
        "section-method-title": "콘텐츠 제작 및 검수",
        "section-method-body": "명언은 원문 출처와 맥락을 기준으로 정리하고, 독자가 이해하기 쉬운 해설과 실천 제안을 함께 제공합니다. 중복 여부를 점검하고 명확한 문장만 수록합니다.",
        "section-resources-title": "관련 자료",
        "resource-1": "Stanford Encyclopedia of Philosophy",
        "resource-2": "Encyclopaedia Britannica: Philosophy",
        "resource-3": "Internet Encyclopedia of Philosophy",
        "section-submit-title": "나만의 명언 등록",
        "section-submit-body": "새로운 명언을 공유해 주세요. 출처와 맥락이 명확할수록 더 좋습니다.",
        "label-name": "이름",
        "label-quote": "명언",
        "submit-button": "폼스프리로 전송",
        "section-promise-title": "이용 약속",
        "section-promise-body": "광고는 콘텐츠를 방해하지 않는 선에서만 표시되며, 정보 탐색이 우선입니다. 콘텐츠와 무관한 키워드나 과장된 표현을 사용하지 않습니다.",
        "section-faq-title": "자주 묻는 질문",
        "faq-1-title": "명언의 출처는 어디인가요?",
        "faq-1-body": "가능한 한 원문 자료를 확인하고, 맥락이 확인된 문장만 제공합니다.",
        "faq-2-title": "광고가 과하게 보이지 않나요?",
        "faq-2-body": "콘텐츠가 중심이 되도록 배치하며, 사용 경험을 해치지 않습니다.",
        "faq-3-title": "철학이 왜 중요한가요?",
        "faq-3-body": "철학은 비판적 사고를 기르고, 삶의 근본적인 질문에 대한 답을 찾는 데 도움을 줍니다.",
        "faq-4-title": "명언을 어떻게 삶에 적용할 수 있나요?",
        "faq-4-body": "명언을 단순히 읽는 것을 넘어, 하루에 한 가지씩 행동으로 옮겨보세요.",
        "faq-5-title": "이 사이트는 어떻게 만들어졌나요?",
        "faq-5-body": "이 사이트는 AI 기술을 활용하여 철학자들의 지혜를 더 많은 사람들과 나누기 위해 만들어졌습니다.",
        "generate-quote-btn": "명언 뽑기",
        "name-placeholder": "예: 김철수",
        "quote-placeholder": "명언을 입력하세요"
    },
    en: {
        "site-badge": "Philosophy Notes",
        "language-label": "Language",
        "hero-title": "Philosopher Quote Generator",
        "hero-subtitle": "Curated quotes that steady your mind and enrich daily life.\nRead today's line with a short reflection and a practical nudge.",
        "hero-cta-primary": "View today's quote",
        "hero-cta-secondary": "Submit a quote",
        "last-updated-label": "Last updated",
        "meta-label-1": "Curation",
        "meta-value-1": "No duplicates, context-first notes",
        "meta-label-2": "Updates",
        "meta-value-2": "New lines every week",
        "meta-label-3": "User focus",
        "meta-value-3": "Ads stay behind the content",
        "nav-summary": "At a glance",
        "nav-quote": "Today's quote",
        "nav-about": "About",
        "nav-insight": "Insights",
        "nav-submit": "Submit",
        "nav-comments": "Comments",
        "section-summary-title": "At a glance",
        "summary-1": "Quotes, reflections, and daily advice in one view.",
        "summary-2": "Philosopher bio, era, and ideas included.",
        "summary-3": "Curated without duplication and grouped by theme.",
        "summary-4": "Supports Korean, English, Japanese, French, and Spanish.",
        "section-quote-title": "Today's philosopher quote",
        "meta-insight-title": "Reflection",
        "meta-prompt-title": "Today's advice",
        "quote-helper": "Tap the button whenever you need a fresh line.",
        "section-about-title": "About this site",
        "section-about-body": "We collect timeless quotes, provide context, and make them easy to understand for everyone.",
        "feature-1": "No duplicates: we avoid repeating the same lines.",
        "feature-2": "Clear purpose: quotes are a starting point for reflection.",
        "feature-3": "Easy navigation: quote and insights stay together.",
        "section-guide-title": "How it works",
        "guide-1": "Press the button to get today's quote.",
        "guide-2": "Read the reflection to understand the context.",
        "guide-3": "Use the advice to take one small action.",
        "guide-4": "Share a new quote through the submission form.",
        "section-insight-title": "Quote insights",
        "section-insight-body": "We pair each quote with a question and a small action to deepen reflection.",
        "insight-card-1-title": "Question of the day",
        "insight-card-1-body": "How would this line change your current situation?",
        "insight-card-2-title": "Small action",
        "insight-card-2-body": "Write one tiny step you can try today.",
        "insight-card-3-title": "Connected reading",
        "insight-card-3-body": "Compare another philosopher on the same theme.",
        "section-criteria-title": "Curation standards",
        "section-criteria-body": "We verify sources and context, prioritize clarity, and avoid duplication or exaggeration.",
        "section-archive-title": "Topic archive",
        "section-archive-body": "Browse quotes by theme and focus on what matters today.",
        "archive-1-title": "Life and practice",
        "archive-1-body": "Actionable lines you can apply right away.",
        "archive-2-title": "Self reflection",
        "archive-2-body": "Questions and insights for honest inner dialogue.",
        "archive-3-title": "Relationships",
        "archive-3-body": "Quotes that deepen understanding of others.",
        "section-method-title": "Editorial process",
        "section-method-body": "We verify sources and context, add clear explanations, and keep only distinct, meaningful lines.",
        "section-resources-title": "References",
        "resource-1": "Stanford Encyclopedia of Philosophy",
        "resource-2": "Encyclopaedia Britannica: Philosophy",
        "resource-3": "Internet Encyclopedia of Philosophy",
        "section-submit-title": "Submit your quote",
        "section-submit-body": "Share a quote with clear source and context for best results.",
        "label-name": "Name",
        "label-quote": "Quote",
        "submit-button": "Send via Formspree",
        "section-promise-title": "Our promise",
        "section-promise-body": "Ads never interrupt the content. We prioritize clarity and avoid misleading keywords.",
        "section-faq-title": "FAQ",
        "faq-1-title": "Where do the quotes come from?",
        "faq-1-body": "We verify primary sources and provide lines with confirmed context.",
        "faq-2-title": "Do ads overwhelm the content?",
        "faq-2-body": "No. Content stays central and the experience remains clean.",
        "faq-3-title": "Why is philosophy important?",
        "faq-3-body": "It builds critical thinking and helps us face essential questions.",
        "faq-4-title": "How do I apply a quote to daily life?",
        "faq-4-body": "Turn one insight into a small action each day.",
        "faq-5-title": "How was this site built?",
        "faq-5-body": "We use AI tools to expand access to philosophical wisdom and keep updating it.",
        "generate-quote-btn": "Generate quote",
        "name-placeholder": "e.g., Alex",
        "quote-placeholder": "Write your quote"
    },
    ja: {
        "site-badge": "Philosophy Notes",
        "language-label": "言語",
        "hero-title": "哲学者名言ジェネレーター",
        "hero-subtitle": "心を整え、日常に深みを与える名言を厳選。\n今日の一文と短い解説・行動のヒントを届けます。",
        "hero-cta-primary": "今日の名言を見る",
        "hero-cta-secondary": "名言を投稿",
        "last-updated-label": "最終更新",
        "meta-label-1": "キュレーション",
        "meta-value-1": "重複なし、文脈重視",
        "meta-label-2": "更新",
        "meta-value-2": "毎週新しい一文",
        "meta-label-3": "ユーザー体験",
        "meta-value-3": "広告はコンテンツの後ろ",
        "nav-summary": "概要",
        "nav-quote": "今日の名言",
        "nav-about": "サイト紹介",
        "nav-insight": "解説",
        "nav-submit": "投稿",
        "nav-comments": "コメント",
        "section-summary-title": "概要",
        "summary-1": "名言・解説・アドバイスを一画面で提供。",
        "summary-2": "哲学者のプロフィールと思想を併記。",
        "summary-3": "重複を避け、テーマ別に整理。",
        "summary-4": "韓国語・英語・日本語・仏語・西語に対応。",
        "section-quote-title": "今日の哲学者名言",
        "meta-insight-title": "解説",
        "meta-prompt-title": "今日のアドバイス",
        "quote-helper": "新しい一文がほしい時に押してください。",
        "section-about-title": "サイト紹介",
        "section-about-body": "古典と現代の名言を収集し、文脈とともにわかりやすく届けます。",
        "feature-1": "重複を避け、同じ文は繰り返しません。",
        "feature-2": "名言は思索の出発点です。",
        "feature-3": "名言と解説を一画面で読めます。",
        "section-guide-title": "使い方",
        "guide-1": "ボタンで今日の名言を表示します。",
        "guide-2": "解説で文脈と要点を理解します。",
        "guide-3": "アドバイスを小さな行動に移します。",
        "guide-4": "投稿フォームで名言を共有できます。",
        "section-insight-title": "名言の解説",
        "section-insight-body": "読んで終わらないよう、問いと行動提案を添えます。",
        "insight-card-1-title": "今日の問い",
        "insight-card-1-body": "この一文を自分の状況に当てはめると？",
        "insight-card-2-title": "実践アイデア",
        "insight-card-2-body": "小さな行動を1つ書き出してみましょう。",
        "insight-card-3-title": "関連読み物",
        "insight-card-3-body": "同じテーマの別の哲学者を比べてみてください。",
        "section-criteria-title": "選定基準",
        "section-criteria-body": "出典と文脈を確認し、明確で重複のない名言を掲載します。",
        "section-archive-title": "テーマ別アーカイブ",
        "section-archive-body": "テーマから選んで読み進められます。",
        "archive-1-title": "生活と実践",
        "archive-1-body": "すぐに試せる実践的な名言。",
        "archive-2-title": "自己内省",
        "archive-2-body": "自分との対話を深める名言。",
        "archive-3-title": "関係と共同体",
        "archive-3-body": "他者理解を深める名言。",
        "section-method-title": "制作と検証",
        "section-method-body": "出典と文脈を確認し、わかりやすい解説と実践提案を添えて掲載します。",
        "section-resources-title": "関連資料",
        "resource-1": "Stanford Encyclopedia of Philosophy",
        "resource-2": "Encyclopaedia Britannica: Philosophy",
        "resource-3": "Internet Encyclopedia of Philosophy",
        "section-submit-title": "名言を投稿",
        "section-submit-body": "出典と文脈が明確な名言を共有してください。",
        "label-name": "名前",
        "label-quote": "名言",
        "submit-button": "Formspreeで送信",
        "section-promise-title": "お約束",
        "section-promise-body": "広告はコンテンツを邪魔しません。誤解を招く表現は使いません。",
        "section-faq-title": "よくある質問",
        "faq-1-title": "出典はどこですか？",
        "faq-1-body": "一次資料を確認し、文脈が明らかな文を掲載します。",
        "faq-2-title": "広告が多すぎませんか？",
        "faq-2-body": "コンテンツが中心になるよう設計しています。",
        "faq-3-title": "哲学はなぜ重要ですか？",
        "faq-3-body": "批判的思考を育み、根本的な問いに向き合う力になります。",
        "faq-4-title": "名言を生活にどう活かせますか？",
        "faq-4-body": "一日一つ、小さな行動に落とし込んでみてください。",
        "faq-5-title": "このサイトはどう作られていますか？",
        "faq-5-body": "AIの力を活用し、哲学の知恵を広く共有するために作られました。",
        "generate-quote-btn": "名言を生成",
        "name-placeholder": "例: タロウ",
        "quote-placeholder": "名言を入力"
    },
    fr: {
        "site-badge": "Philosophy Notes",
        "language-label": "Langue",
        "hero-title": "Générateur de citations philosophiques",
        "hero-subtitle": "Des citations soigneusement choisies pour clarifier l'esprit.\nLisez la phrase du jour avec une brève réflexion et un conseil.",
        "hero-cta-primary": "Voir la citation du jour",
        "hero-cta-secondary": "Soumettre une citation",
        "last-updated-label": "Dernière mise à jour",
        "meta-label-1": "Sélection",
        "meta-value-1": "Sans doublons, contexte d'abord",
        "meta-label-2": "Mises à jour",
        "meta-value-2": "Nouvelles phrases chaque semaine",
        "meta-label-3": "Expérience",
        "meta-value-3": "Les pubs restent après le contenu",
        "nav-summary": "En bref",
        "nav-quote": "Citation du jour",
        "nav-about": "À propos",
        "nav-insight": "Analyses",
        "nav-submit": "Soumettre",
        "nav-comments": "Commentaires",
        "section-summary-title": "En bref",
        "summary-1": "Citation, explication et conseil au même endroit.",
        "summary-2": "Profil du philosophe, dates et idées clés.",
        "summary-3": "Sélection sans doublons, classée par thèmes.",
        "summary-4": "Coréen, anglais, japonais, français et espagnol.",
        "section-quote-title": "Citation du jour",
        "meta-insight-title": "Explication",
        "meta-prompt-title": "Conseil du jour",
        "quote-helper": "Appuyez pour une nouvelle citation.",
        "section-about-title": "À propos du site",
        "section-about-body": "Nous rassemblons des citations, les contextualisons et les rendons accessibles.",
        "feature-1": "Pas de doublons : chaque phrase est unique.",
        "feature-2": "Un objectif clair : déclencher la réflexion.",
        "feature-3": "Navigation simple : citation et analyse ensemble.",
        "section-guide-title": "Mode d'emploi",
        "guide-1": "Cliquez pour afficher la citation du jour.",
        "guide-2": "Lisez l'explication pour le contexte.",
        "guide-3": "Transformez le conseil en petite action.",
        "guide-4": "Soumettez une nouvelle citation si besoin.",
        "section-insight-title": "Analyse des citations",
        "section-insight-body": "Chaque citation vient avec une question et une petite action.",
        "insight-card-1-title": "Question du jour",
        "insight-card-1-body": "Comment appliquer cette phrase à votre situation ?",
        "insight-card-2-title": "Petit geste",
        "insight-card-2-body": "Notez une action simple à tenter aujourd'hui.",
        "insight-card-3-title": "Lecture liée",
        "insight-card-3-body": "Comparez un autre philosophe sur le même thème.",
        "section-criteria-title": "Critères",
        "section-criteria-body": "Nous vérifions les sources, privilégions la clarté et évitons l'exagération.",
        "section-archive-title": "Archives par thème",
        "section-archive-body": "Parcourez les thèmes pour trouver l'essentiel.",
        "archive-1-title": "Vie et pratique",
        "archive-1-body": "Des citations applicables immédiatement.",
        "archive-2-title": "Introspection",
        "archive-2-body": "Des phrases pour approfondir le dialogue intérieur.",
        "archive-3-title": "Relations",
        "archive-3-body": "Pour mieux comprendre les autres.",
        "section-method-title": "Méthode éditoriale",
        "section-method-body": "Nous vérifions les sources, ajoutons une explication claire et gardons des citations uniques.",
        "section-resources-title": "Ressources",
        "resource-1": "Stanford Encyclopedia of Philosophy",
        "resource-2": "Encyclopaedia Britannica: Philosophy",
        "resource-3": "Internet Encyclopedia of Philosophy",
        "section-submit-title": "Soumettre une citation",
        "section-submit-body": "Partagez une citation avec source et contexte.",
        "label-name": "Nom",
        "label-quote": "Citation",
        "submit-button": "Envoyer via Formspree",
        "section-promise-title": "Notre promesse",
        "section-promise-body": "Les pubs ne prennent pas le dessus. Nous évitons les mots trompeurs.",
        "section-faq-title": "FAQ",
        "faq-1-title": "D'où viennent les citations ?",
        "faq-1-body": "Nous vérifions les sources et le contexte.",
        "faq-2-title": "Trop de pubs ?",
        "faq-2-body": "Le contenu reste central.",
        "faq-3-title": "Pourquoi la philosophie est-elle importante ?",
        "faq-3-body": "Elle développe l'esprit critique et aide à réfléchir aux questions essentielles.",
        "faq-4-title": "Comment appliquer une citation ?",
        "faq-4-body": "Transformez un insight en petite action quotidienne.",
        "faq-5-title": "Comment ce site a-t-il été créé ?",
        "faq-5-body": "Nous utilisons l'IA pour partager plus largement la sagesse philosophique.",
        "generate-quote-btn": "Générer une citation",
        "name-placeholder": "ex. Marie",
        "quote-placeholder": "Saisissez la citation"
    },
    es: {
        "site-badge": "Philosophy Notes",
        "language-label": "Idioma",
        "hero-title": "Generador de citas filosóficas",
        "hero-subtitle": "Citas seleccionadas para ordenar la mente.\nLee la frase de hoy con una breve reflexión y consejo.",
        "hero-cta-primary": "Ver la cita de hoy",
        "hero-cta-secondary": "Enviar una cita",
        "last-updated-label": "Última actualización",
        "meta-label-1": "Curaduría",
        "meta-value-1": "Sin duplicados, con contexto",
        "meta-label-2": "Actualizaciones",
        "meta-value-2": "Nuevas frases cada semana",
        "meta-label-3": "Experiencia",
        "meta-value-3": "Los anuncios van después del contenido",
        "nav-summary": "Resumen",
        "nav-quote": "Cita de hoy",
        "nav-about": "Acerca de",
        "nav-insight": "Comentarios",
        "nav-submit": "Enviar",
        "nav-comments": "Comentarios",
        "section-summary-title": "Resumen",
        "summary-1": "Cita, explicación y consejo en un solo lugar.",
        "summary-2": "Perfil del filósofo, fechas y rasgos clave.",
        "summary-3": "Curaduría sin duplicados y por temas.",
        "summary-4": "Coreano, inglés, japonés, francés y español.",
        "section-quote-title": "Cita filosófica del día",
        "meta-insight-title": "Explicación",
        "meta-prompt-title": "Consejo de hoy",
        "quote-helper": "Pulsa para obtener una nueva frase.",
        "section-about-title": "Sobre el sitio",
        "section-about-body": "Reunimos citas clásicas, añadimos contexto y las hacemos claras.",
        "feature-1": "Sin duplicados: evitamos repetir frases.",
        "feature-2": "Propósito claro: iniciar la reflexión.",
        "feature-3": "Navegación sencilla: cita y análisis juntos.",
        "section-guide-title": "Cómo usarlo",
        "guide-1": "Pulsa el botón para ver la cita de hoy.",
        "guide-2": "Lee la explicación para el contexto.",
        "guide-3": "Convierte el consejo en una acción pequeña.",
        "guide-4": "Comparte una cita nueva si lo deseas.",
        "section-insight-title": "Comentarios de citas",
        "section-insight-body": "Cada cita viene con una pregunta y una acción pequeña.",
        "insight-card-1-title": "Pregunta del día",
        "insight-card-1-body": "¿Cómo aplicas esta frase a tu situación?",
        "insight-card-2-title": "Acción pequeña",
        "insight-card-2-body": "Escribe un paso sencillo para hoy.",
        "insight-card-3-title": "Lectura relacionada",
        "insight-card-3-body": "Compara otro filósofo sobre el mismo tema.",
        "section-criteria-title": "Criterios",
        "section-criteria-body": "Verificamos fuentes y contexto, evitamos exageraciones.",
        "section-archive-title": "Archivo por temas",
        "section-archive-body": "Explora temas para encontrar lo esencial.",
        "archive-1-title": "Vida y práctica",
        "archive-1-body": "Frases aplicables en el día a día.",
        "archive-2-title": "Auto reflexión",
        "archive-2-body": "Preguntas para un diálogo interior honesto.",
        "archive-3-title": "Relaciones",
        "archive-3-body": "Citas para comprender a los demás.",
        "section-method-title": "Proceso editorial",
        "section-method-body": "Verificamos fuentes y contexto, añadimos explicación clara y evitamos duplicados.",
        "section-resources-title": "Recursos",
        "resource-1": "Stanford Encyclopedia of Philosophy",
        "resource-2": "Encyclopaedia Britannica: Philosophy",
        "resource-3": "Internet Encyclopedia of Philosophy",
        "section-submit-title": "Enviar una cita",
        "section-submit-body": "Comparte una cita con fuente y contexto claros.",
        "label-name": "Nombre",
        "label-quote": "Cita",
        "submit-button": "Enviar con Formspree",
        "section-promise-title": "Nuestro compromiso",
        "section-promise-body": "Los anuncios no interrumpen el contenido. Evitamos palabras engañosas.",
        "section-faq-title": "Preguntas frecuentes",
        "faq-1-title": "¿De dónde salen las citas?",
        "faq-1-body": "Verificamos las fuentes y el contexto.",
        "faq-2-title": "¿Hay demasiados anuncios?",
        "faq-2-body": "El contenido sigue siendo lo principal.",
        "faq-3-title": "¿Por qué es importante la filosofía?",
        "faq-3-body": "Fomenta el pensamiento crítico y ayuda a responder preguntas esenciales.",
        "faq-4-title": "¿Cómo aplico una cita en la vida diaria?",
        "faq-4-body": "Convierte una idea en una acción pequeña cada día.",
        "faq-5-title": "¿Cómo se creó este sitio?",
        "faq-5-body": "Usamos IA para compartir la sabiduría filosófica con más personas.",
        "generate-quote-btn": "Generar cita",
        "name-placeholder": "ej. Ana",
        "quote-placeholder": "Escribe la cita"
    }
};

const messages = {
    ko: {
        sending: "전송 중...",
        success: "등록 완료! 소중한 명언 감사합니다.",
        failure: "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
        network: "네트워크 오류가 발생했습니다. 다시 시도해 주세요."
    },
    en: {
        sending: "Sending...",
        success: "Submitted! Thanks for sharing your quote.",
        failure: "Submission failed. Please try again shortly.",
        network: "Network error. Please try again."
    },
    ja: {
        sending: "送信中...",
        success: "送信完了。名言をありがとうございます。",
        failure: "送信に失敗しました。しばらくして再試行してください。",
        network: "ネットワークエラーが発生しました。"
    },
    fr: {
        sending: "Envoi...",
        success: "Envoyé. Merci pour votre citation.",
        failure: "Échec de l'envoi. Réessayez plus tard.",
        network: "Erreur réseau. Réessayez."
    },
    es: {
        sending: "Enviando...",
        success: "Enviado. Gracias por tu cita.",
        failure: "Falló el envío. Inténtalo de nuevo.",
        network: "Error de red. Inténtalo otra vez."
    }
};

const tagLabels = {
    ko: {
        reflection: "자기성찰",
        humility: "겸손",
        learning: "배움",
        direction: "삶의방향",
        happiness: "행복",
        goal: "목표",
        thought: "사유",
        critique: "비판적사고",
        meaning: "의미",
        courage: "용기",
        growth: "성장",
        passion: "열정",
        work: "일",
        resilience: "회복",
        challenge: "도전",
        simplicity: "단순함",
        mind: "마음",
        change: "변화",
        time: "시간",
        preparation: "준비",
        action: "행동",
        present: "현재",
        focus: "집중",
        attachment: "집착",
        balance: "균형"
    },
    en: {
        reflection: "Reflection",
        humility: "Humility",
        learning: "Learning",
        direction: "Direction",
        happiness: "Happiness",
        goal: "Purpose",
        thought: "Thought",
        critique: "Critical thinking",
        meaning: "Meaning",
        courage: "Courage",
        growth: "Growth",
        passion: "Passion",
        work: "Work",
        resilience: "Resilience",
        challenge: "Challenge",
        simplicity: "Simplicity",
        mind: "Mind",
        change: "Change",
        time: "Time",
        preparation: "Preparation",
        action: "Action",
        present: "Presence",
        focus: "Focus",
        attachment: "Attachment",
        balance: "Balance"
    },
    ja: {
        reflection: "自己内省",
        humility: "謙虚",
        learning: "学び",
        direction: "方向性",
        happiness: "幸福",
        goal: "目的",
        thought: "思考",
        critique: "批判的思考",
        meaning: "意味",
        courage: "勇気",
        growth: "成長",
        passion: "情熱",
        work: "仕事",
        resilience: "回復力",
        challenge: "挑戦",
        simplicity: "シンプル",
        mind: "心",
        change: "変化",
        time: "時間",
        preparation: "準備",
        action: "行動",
        present: "現在",
        focus: "集中",
        attachment: "執着",
        balance: "バランス"
    },
    fr: {
        reflection: "Réflexion",
        humility: "Humilité",
        learning: "Apprentissage",
        direction: "Direction",
        happiness: "Bonheur",
        goal: "But",
        thought: "Pensée",
        critique: "Esprit critique",
        meaning: "Sens",
        courage: "Courage",
        growth: "Croissance",
        passion: "Passion",
        work: "Travail",
        resilience: "Résilience",
        challenge: "Défi",
        simplicity: "Simplicité",
        mind: "Esprit",
        change: "Changement",
        time: "Temps",
        preparation: "Préparation",
        action: "Action",
        present: "Présent",
        focus: "Concentration",
        attachment: "Attachement",
        balance: "Équilibre"
    },
    es: {
        reflection: "Reflexión",
        humility: "Humildad",
        learning: "Aprendizaje",
        direction: "Dirección",
        happiness: "Felicidad",
        goal: "Meta",
        thought: "Pensamiento",
        critique: "Pensamiento crítico",
        meaning: "Sentido",
        courage: "Valor",
        growth: "Crecimiento",
        passion: "Pasión",
        work: "Trabajo",
        resilience: "Resiliencia",
        challenge: "Desafío",
        simplicity: "Sencillez",
        mind: "Mente",
        change: "Cambio",
        time: "Tiempo",
        preparation: "Preparación",
        action: "Acción",
        present: "Presente",
        focus: "Enfoque",
        attachment: "Apego",
        balance: "Equilibrio"
    }
};

const philosophers = {
    socrates: {
        name: { ko: "소크라테스", en: "Socrates", ja: "ソクラテス", fr: "Socrate", es: "Sócrates" },
        life: { ko: "기원전 469~399", en: "469–399 BCE", ja: "紀元前469〜399", fr: "469–399 av. J.-C.", es: "469–399 a. C." },
        origin: { ko: "그리스", en: "Greece", ja: "ギリシャ", fr: "Grèce", es: "Grecia" },
        trait: {
            ko: "문답법으로 덕과 지식을 탐구한 윤리 사상가",
            en: "Ethical thinker known for the Socratic method",
            ja: "問答法で徳と知を探究した倫理思想家",
            fr: "Penseur éthique connu pour la méthode socratique",
            es: "Pensador ético conocido por el método socrático"
        }
    },
    aristotle: {
        name: { ko: "아리스토텔레스", en: "Aristotle", ja: "アリストテレス", fr: "Aristote", es: "Aristóteles" },
        life: { ko: "기원전 384~322", en: "384–322 BCE", ja: "紀元前384〜322", fr: "384–322 av. J.-C.", es: "384–322 a. C." },
        origin: { ko: "그리스", en: "Greece", ja: "ギリシャ", fr: "Grèce", es: "Grecia" },
        trait: {
            ko: "덕과 행복의 실천을 강조한 철학자",
            en: "Focused on virtue ethics and practical flourishing",
            ja: "徳と幸福の実践を重視した哲学者",
            fr: "Philosophe de l'éthique des vertus et de l'épanouissement",
            es: "Filósofo de la ética de la virtud y la realización práctica"
        }
    },
    plato: {
        name: { ko: "플라톤", en: "Plato", ja: "プラトン", fr: "Platon", es: "Platón" },
        life: { ko: "기원전 427~347", en: "427–347 BCE", ja: "紀元前427〜347", fr: "427–347 av. J.-C.", es: "427–347 a. C." },
        origin: { ko: "그리스", en: "Greece", ja: "ギリシャ", fr: "Grèce", es: "Grecia" },
        trait: {
            ko: "이데아와 정의를 탐구한 이상주의 철학자",
            en: "Idealist philosopher of Forms and justice",
            ja: "イデアと正義を探究した観念論者",
            fr: "Philosophe idéaliste des Idées et de la justice",
            es: "Filósofo idealista de las Formas y la justicia"
        }
    },
    confucius: {
        name: { ko: "공자", en: "Confucius", ja: "孔子", fr: "Confucius", es: "Confucio" },
        life: { ko: "기원전 551~479", en: "551–479 BCE", ja: "紀元前551〜479", fr: "551–479 av. J.-C.", es: "551–479 a. C." },
        origin: { ko: "중국", en: "China", ja: "中国", fr: "Chine", es: "China" },
        trait: {
            ko: "인과 예를 통해 조화를 강조한 사상가",
            en: "Teacher of moral cultivation and social harmony",
            ja: "徳と礼で調和を説いた思想家",
            fr: "Penseur de la cultivation morale et de l'harmonie sociale",
            es: "Pensador de la formación moral y la armonía social"
        }
    },
    heraclitus: {
        name: { ko: "헤라클레이토스", en: "Heraclitus", ja: "ヘラクレイトス", fr: "Héraclite", es: "Heráclito" },
        life: { ko: "기원전 535~475", en: "c. 535–475 BCE", ja: "紀元前535〜475頃", fr: "v. 535–475 av. J.-C.", es: "c. 535–475 a. C." },
        origin: { ko: "그리스", en: "Greece", ja: "ギリシャ", fr: "Grèce", es: "Grecia" },
        trait: {
            ko: "만물의 흐름과 변화를 강조한 자연철학자",
            en: "Philosopher of flux and constant change",
            ja: "万物流転を説いた自然哲学者",
            fr: "Philosophe du flux et du changement",
            es: "Filósofo del cambio constante"
        }
    },
    buddha: {
        name: { ko: "붓다", en: "Buddha", ja: "ブッダ", fr: "Bouddha", es: "Buda" },
        life: { ko: "기원전 563~483", en: "c. 563–483 BCE", ja: "紀元前563〜483頃", fr: "v. 563–483 av. J.-C.", es: "c. 563–483 a. C." },
        origin: { ko: "인도", en: "India", ja: "インド", fr: "Inde", es: "India" },
        trait: {
            ko: "고통의 원인과 해탈의 길을 제시한 수행자",
            en: "Teacher of the path beyond suffering",
            ja: "苦からの解放を説いた修行者",
            fr: "Enseignant de la voie vers la libération",
            es: "Maestro del camino hacia la liberación"
        }
    },
    dalai_lama: {
        name: { ko: "달라이 라마", en: "Dalai Lama", ja: "ダライ・ラマ", fr: "Dalaï-Lama", es: "Dalái Lama" },
        life: { ko: "1935~", en: "1935–", ja: "1935年〜", fr: "1935–", es: "1935–" },
        origin: { ko: "티베트", en: "Tibet", ja: "チベット", fr: "Tibet", es: "Tíbet" },
        trait: {
            ko: "자비와 평화를 강조한 현대의 영적 지도자",
            en: "Modern spiritual leader emphasizing compassion",
            ja: "慈悲と平和を説く現代の精神的指導者",
            fr: "Leader spirituel moderne axé sur la compassion",
            es: "Líder espiritual moderno centrado en la compasión"
        }
    }
};

const quotes = [
    {
        philosopherId: "socrates",
        text: {
            ko: "참된 지혜는 자신이 아무것도 모른다는 것을 아는 데 있다.",
            en: "True wisdom is knowing that you know nothing.",
            ja: "真の知恵とは、自分が何も知らないと知ることだ。",
            fr: "La vraie sagesse est de savoir que l'on ne sait rien.",
            es: "La verdadera sabiduría es saber que no sabes nada."
        },
        insight: {
            ko: "겸손을 인정할 때 배움의 문이 열립니다. 앎의 한계를 깨닫는 순간이 성장의 출발점입니다.",
            en: "Humility opens the door to learning. Recognizing limits starts growth.",
            ja: "謙虚さが学びの扉を開きます。限界を知ることが成長の始まりです。",
            fr: "L'humilité ouvre l'apprentissage. Reconnaître ses limites lance la croissance.",
            es: "La humildad abre el aprendizaje. Reconocer límites inicia el crecimiento."
        },
        prompt: {
            ko: "오늘은 모르는 것을 솔직히 인정하고 질문 하나를 더 던져보세요.",
            en: "Today, admit what you don't know and ask one more question.",
            ja: "今日は知らないことを認め、もう一つ質問してみましょう。",
            fr: "Aujourd'hui, admettez ce que vous ne savez pas et posez une question de plus.",
            es: "Hoy, admite lo que no sabes y haz una pregunta más."
        },
        tags: ["reflection", "humility", "learning"]
    },
    {
        philosopherId: "socrates",
        text: {
            ko: "성찰하지 않는 삶은 살 가치가 없다.",
            en: "The unexamined life is not worth living.",
            ja: "省察のない人生は生きる価値がない。",
            fr: "Une vie sans examen ne vaut pas la peine d'être vécue.",
            es: "Una vida sin examen no merece ser vivida."
        },
        insight: {
            ko: "자신을 돌아보는 순간이 삶의 방향을 조정합니다. 성찰은 반복을 의미로 바꿉니다.",
            en: "Reflection redirects life. It turns routine into meaning.",
            ja: "省察は人生の方向を整え、日常に意味を与えます。",
            fr: "La réflexion réoriente la vie et donne du sens au quotidien.",
            es: "La reflexión reorienta la vida y da sentido a la rutina."
        },
        prompt: {
            ko: "오늘 하루 중 가장 의미 있었던 순간을 한 줄로 기록해 보세요.",
            en: "Write one line about the most meaningful moment today.",
            ja: "今日一番意味のあった瞬間を一行で書いてみましょう。",
            fr: "Notez en une ligne le moment le plus significatif d'aujourd'hui.",
            es: "Escribe una línea sobre el momento más significativo de hoy."
        },
        tags: ["reflection", "direction"]
    },
    {
        philosopherId: "aristotle",
        text: {
            ko: "행복은 최고의 선이다.",
            en: "Happiness is the highest good.",
            ja: "幸福は最高の善である。",
            fr: "Le bonheur est le plus grand bien.",
            es: "La felicidad es el bien supremo."
        },
        insight: {
            ko: "행복은 우연이 아니라 선택의 결과입니다. 작은 선택이 삶의 질을 결정합니다.",
            en: "Happiness is built by choices. Small decisions shape your day.",
            ja: "幸福は選択の結果です。小さな選択が一日を作ります。",
            fr: "Le bonheur se construit par les choix. Les petits choix façonnent la journée.",
            es: "La felicidad se construye con decisiones. Los pequeños pasos cuentan."
        },
        prompt: {
            ko: "오늘은 나를 건강하게 만드는 선택 한 가지를 실천해 보세요.",
            en: "Make one choice today that supports your well-being.",
            ja: "今日は自分を整える選択を一つしてみましょう。",
            fr: "Faites aujourd'hui un choix qui soutient votre bien-être.",
            es: "Hoy elige una acción que favorezca tu bienestar."
        },
        tags: ["happiness", "goal"]
    },
    {
        philosopherId: "aristotle",
        text: {
            ko: "교육받은 마음의 표지는 생각을 받아들이지 않고도 사유할 수 있는 것이다.",
            en: "It is the mark of an educated mind to entertain a thought without accepting it.",
            ja: "教育された心の印は、同意せずとも考えを抱けることだ。",
            fr: "Un esprit éduqué peut envisager une idée sans l'accepter.",
            es: "La mente educada puede considerar una idea sin aceptarla."
        },
        insight: {
            ko: "생각을 이해하는 능력은 동의보다 먼저 옵니다. 열린 사유가 판단을 단단하게 합니다.",
            en: "Understanding comes before agreement. Openness strengthens judgment.",
            ja: "理解は同意の前にあります。開かれた思考が判断を強くします。",
            fr: "Comprendre précède l'accord. L'ouverture renforce le jugement.",
            es: "Comprender precede al acuerdo. La apertura fortalece el juicio."
        },
        prompt: {
            ko: "오늘은 반대 의견을 한 번 더 공정하게 정리해 보세요.",
            en: "Reframe an opposing view fairly today.",
            ja: "反対意見を一度、公正に整理してみましょう。",
            fr: "Reformulez aujourd'hui une opinion opposée avec équité.",
            es: "Reformula hoy una opinión contraria con justicia."
        },
        tags: ["thought", "critique"]
    },
    {
        philosopherId: "plato",
        text: {
            ko: "인간은 의미를 찾는 존재다.",
            en: "Human beings are seekers of meaning.",
            ja: "人間は意味を探す存在だ。",
            fr: "L'humain est en quête de sens.",
            es: "El ser humano busca sentido."
        },
        insight: {
            ko: "의미는 찾는 것이 아니라 만들어가는 과정에서 드러납니다. 행동이 의미를 완성합니다.",
            en: "Meaning is made, not found. Action completes it.",
            ja: "意味は見つけるより、作り出すもの。行動が意味を完成させます。",
            fr: "Le sens se construit. L'action l'accomplit.",
            es: "El sentido se construye. La acción lo completa."
        },
        prompt: {
            ko: "오늘 의미 있는 한 가지 행동을 선택해 보세요.",
            en: "Choose one meaningful action for today.",
            ja: "今日は意味のある行動を一つ選びましょう。",
            fr: "Choisissez une action significative aujourd'hui.",
            es: "Elige una acción significativa para hoy."
        },
        tags: ["meaning", "reflection"]
    },
    {
        philosopherId: "plato",
        text: {
            ko: "어둠을 두려워하는 아이는 쉽게 용서할 수 있지만, 빛을 두려워하는 어른이야말로 비극이다.",
            en: "We can forgive a child who fears the dark, but an adult who fears the light is tragic.",
            ja: "暗闇を恐れる子どもは許せるが、光を恐れる大人こそ悲劇だ。",
            fr: "On pardonne l'enfant qui craint l'obscurité, mais l'adulte qui craint la lumière est tragique.",
            es: "Perdonamos al niño que teme la oscuridad, pero el adulto que teme la luz es trágico."
        },
        insight: {
            ko: "성장은 불편한 진실을 마주하는 순간 시작됩니다. 빛을 피하지 않을 때 길이 보입니다.",
            en: "Growth begins with uncomfortable truth. Facing light reveals the path.",
            ja: "成長は不都合な真実に向き合う瞬間から始まります。",
            fr: "La croissance commence avec une vérité inconfortable. La lumière révèle la voie.",
            es: "El crecimiento empieza al enfrentar verdades incómodas. La luz muestra el camino."
        },
        prompt: {
            ko: "오늘은 미뤄둔 진실 하나를 정면으로 바라보세요.",
            en: "Face one postponed truth today.",
            ja: "今日は先延ばしにしていた真実に向き合いましょう。",
            fr: "Affrontez aujourd'hui une vérité que vous évitez.",
            es: "Enfrenta hoy una verdad que has pospuesto."
        },
        tags: ["courage", "growth"]
    },
    {
        philosopherId: "confucius",
        text: {
            ko: "위대한 일을 하는 유일한 방법은 하는 일을 사랑하는 것이다.",
            en: "The only way to do great work is to love what you do.",
            ja: "偉大な仕事をする唯一の方法は、自分の仕事を愛することだ。",
            fr: "La seule façon de faire un grand travail est d'aimer ce que l'on fait.",
            es: "La única manera de hacer un gran trabajo es amar lo que haces."
        },
        insight: {
            ko: "좋아하는 마음이 지속력을 만듭니다. 의미를 발견할 때 성취가 따라옵니다.",
            en: "Affection builds endurance. Meaning fuels achievement.",
            ja: "好きという気持ちが継続力を生み、意味が成果を引き寄せます。",
            fr: "L'affection crée l'endurance. Le sens alimente la réussite.",
            es: "El gusto crea constancia. El sentido alimenta el logro."
        },
        prompt: {
            ko: "오늘은 좋아하는 일을 10분이라도 더 해보세요.",
            en: "Spend 10 extra minutes on something you enjoy.",
            ja: "今日は好きなことに10分だけ多く使ってみましょう。",
            fr: "Consacrez 10 minutes de plus à ce que vous aimez.",
            es: "Dedica 10 minutos extra a algo que disfrutes."
        },
        tags: ["passion", "work"]
    },
    {
        philosopherId: "confucius",
        text: {
            ko: "우리의 영광은 결코 넘어지지 않는 데 있지 않고, 넘어질 때마다 일어서는 데 있다.",
            en: "Our glory is not in never falling, but in rising every time we fall.",
            ja: "栄光とは倒れないことではなく、倒れるたびに立ち上がることだ。",
            fr: "Notre gloire n'est pas de ne jamais tomber, mais de nous relever à chaque chute.",
            es: "Nuestra gloria no está en no caer, sino en levantarnos cada vez."
        },
        insight: {
            ko: "실패는 과정의 일부입니다. 다시 일어서는 힘이 곧 성장의 증거입니다.",
            en: "Failure is part of the path. Recovery is proof of growth.",
            ja: "失敗は過程の一部です。立ち上がる力が成長の証です。",
            fr: "L'échec fait partie du chemin. Se relever prouve la croissance.",
            es: "El fracaso es parte del camino. Levantarse demuestra crecimiento."
        },
        prompt: {
            ko: "오늘은 한 번 더 시도해 볼 용기를 내보세요.",
            en: "Try once more today, even if it's small.",
            ja: "今日は小さくても、もう一度挑戦してみましょう。",
            fr: "Essayez encore une fois aujourd'hui, même un petit pas.",
            es: "Hoy intenta una vez más, aunque sea un paso pequeño."
        },
        tags: ["resilience", "challenge"]
    },
    {
        philosopherId: "confucius",
        text: {
            ko: "삶은 정말 단순하지만, 우리는 그것을 복잡하게 만든다.",
            en: "Life is really simple, but we insist on making it complicated.",
            ja: "人生は本来シンプルだが、私たちが複雑にしてしまう。",
            fr: "La vie est simple, mais nous insistons pour la compliquer.",
            es: "La vida es simple, pero insistimos en complicarla."
        },
        insight: {
            ko: "복잡함은 선택에서 시작됩니다. 핵심을 남길수록 마음은 가벼워집니다.",
            en: "Complexity starts with choices. Keeping essentials lightens the mind.",
            ja: "複雑さは選択から生まれます。核を残すほど心は軽くなります。",
            fr: "La complexité vient des choix. Garder l'essentiel allège l'esprit.",
            es: "La complejidad nace de las elecciones. Lo esencial aligera la mente."
        },
        prompt: {
            ko: "오늘은 하나를 덜어내는 선택을 해보세요.",
            en: "Remove one unnecessary thing today.",
            ja: "今日は不要なものを一つ減らしてみましょう。",
            fr: "Retirez aujourd'hui une chose inutile.",
            es: "Hoy elimina una cosa innecesaria."
        },
        tags: ["simplicity", "mind"]
    },
    {
        philosopherId: "heraclitus",
        text: {
            ko: "같은 강에 두 번 발을 담글 수 없다. 강도, 그도 같지 않기 때문이다.",
            en: "No one steps into the same river twice, for both the river and the person change.",
            ja: "同じ川に二度入ることはできない。川も人も変わるからだ。",
            fr: "On ne se baigne jamais deux fois dans le même fleuve.",
            es: "Nadie se baña dos veces en el mismo río."
        },
        insight: {
            ko: "모든 것은 흐르고 변합니다. 나 역시 지금의 흐름을 받아들일 때 성장합니다.",
            en: "Everything flows. Growth comes from moving with the current.",
            ja: "すべては流れます。流れを受け入れる時に成長します。",
            fr: "Tout est flux. Grandir, c'est avancer avec lui.",
            es: "Todo fluye. Crecer es avanzar con la corriente."
        },
        prompt: {
            ko: "오늘은 변화에 열린 태도를 유지해 보세요.",
            en: "Keep an open attitude toward change today.",
            ja: "今日は変化に開かれた姿勢を保ちましょう。",
            fr: "Gardez une attitude ouverte au changement aujourd'hui.",
            es: "Mantén hoy una actitud abierta al cambio."
        },
        tags: ["change", "time"]
    },
    {
        philosopherId: "heraclitus",
        text: {
            ko: "변화만이 삶의 유일한 상수다.",
            en: "Change is the only constant in life.",
            ja: "変化こそが唯一の常である。",
            fr: "Le changement est la seule constante.",
            es: "El cambio es la única constante."
        },
        insight: {
            ko: "변화를 받아들이는 순간 길이 넓어집니다. 유연함이 기회를 만듭니다.",
            en: "Accepting change opens possibilities. Flexibility creates opportunities.",
            ja: "変化を受け入れると可能性が広がります。柔軟さが機会を生みます。",
            fr: "Accepter le changement ouvre des possibilités. La souplesse crée des opportunités.",
            es: "Aceptar el cambio abre posibilidades. La flexibilidad crea oportunidades."
        },
        prompt: {
            ko: "오늘은 새로운 선택을 하나 시도해 보세요.",
            en: "Try one new choice today.",
            ja: "今日は新しい選択を一つ試してみましょう。",
            fr: "Essayez un nouveau choix aujourd'hui.",
            es: "Prueba una nueva elección hoy."
        },
        tags: ["change", "preparation"]
    },
    {
        philosopherId: "buddha",
        text: {
            ko: "마음이 모든 것이다. 당신이 생각하는 대로 당신이 된다.",
            en: "All that we are is the result of what we have thought.",
            ja: "心がすべてである。思う通りに自分になる。",
            fr: "Nous sommes le résultat de nos pensées.",
            es: "Somos el resultado de lo que pensamos."
        },
        insight: {
            ko: "마음의 방향이 행동을 결정합니다. 마음을 정리하면 하루의 리듬이 달라집니다.",
            en: "Mindset shapes action. A clear mind changes your rhythm.",
            ja: "心の向きが行動を決めます。整えると一日が変わります。",
            fr: "L'esprit oriente l'action. Un esprit clair change la journée.",
            es: "La mente guía la acción. Aclararla cambia tu ritmo."
        },
        prompt: {
            ko: "오늘은 긍정적인 생각을 한 줄 적어보세요.",
            en: "Write one positive thought today.",
            ja: "今日は前向きな思いを一行書いてみましょう。",
            fr: "Écrivez une pensée positive aujourd'hui.",
            es: "Escribe hoy un pensamiento positivo."
        },
        tags: ["mind", "action"]
    },
    {
        philosopherId: "buddha",
        text: {
            ko: "과거에 머물지 말고, 미래를 꿈꾸지 말고, 현재에 마음을 모아라.",
            en: "Do not dwell in the past, do not dream of the future, concentrate the mind on the present.",
            ja: "過去にとらわれず、未来を夢見ず、今この瞬間に心を置け。",
            fr: "Ne vivez pas dans le passé, ne rêvez pas du futur, concentrez l'esprit sur le présent.",
            es: "No vivas en el pasado ni sueñes el futuro; concentra la mente en el presente."
        },
        insight: {
            ko: "현재에 집중하면 마음이 평온해집니다. 지금 이 순간이 가장 확실한 기반입니다.",
            en: "Presence calms the mind. This moment is the most reliable ground.",
            ja: "今に集中すると心が静まります。今この瞬間が最も確かな基盤です。",
            fr: "La présence apaise l'esprit. Ce moment est la base la plus sûre.",
            es: "La presencia calma la mente. Este momento es la base más firme."
        },
        prompt: {
            ko: "오늘은 한 가지에만 집중해 보세요.",
            en: "Focus on just one thing today.",
            ja: "今日は一つのことに集中してみましょう。",
            fr: "Concentrez-vous sur une seule chose aujourd'hui.",
            es: "Concéntrate en una sola cosa hoy."
        },
        tags: ["present", "focus"]
    },
    {
        philosopherId: "dalai_lama",
        text: {
            ko: "행복은 준비된 것이 아니다. 그것은 당신의 행동에서 나온다.",
            en: "Happiness is not something ready-made. It comes from your own actions.",
            ja: "幸福は用意されたものではない。自分の行動から生まれる。",
            fr: "Le bonheur n'est pas prêt à l'emploi. Il vient de vos actions.",
            es: "La felicidad no está hecha de antemano. Proviene de tus acciones."
        },
        insight: {
            ko: "행동이 감정을 바꿉니다. 작은 친절이 하루의 방향을 바꿉니다.",
            en: "Action shapes emotion. A small kindness can shift the day.",
            ja: "行動が感情を変えます。小さな親切が一日を変えます。",
            fr: "L'action transforme l'émotion. Une petite bonté change la journée.",
            es: "La acción transforma la emoción. Una pequeña amabilidad cambia el día."
        },
        prompt: {
            ko: "오늘은 누군가에게 따뜻한 말을 전해 보세요.",
            en: "Say one warm thing to someone today.",
            ja: "今日は誰かに温かい言葉を伝えてみましょう。",
            fr: "Dites un mot chaleureux à quelqu'un aujourd'hui.",
            es: "Di algo amable a alguien hoy."
        },
        tags: ["happiness", "action"]
    },
    {
        philosopherId: "buddha",
        text: {
            ko: "고통의 뿌리는 집착이다.",
            en: "The root of suffering is attachment.",
            ja: "苦しみの根は執着である。",
            fr: "La racine de la souffrance est l'attachement.",
            es: "La raíz del sufrimiento es el apego."
        },
        insight: {
            ko: "집착을 내려놓을수록 마음의 공간이 넓어집니다. 균형은 비움에서 시작됩니다.",
            en: "Letting go creates space. Balance begins with release.",
            ja: "手放すほど心の余白が広がります。バランスは解放から始まります。",
            fr: "Lâcher prise crée de l'espace. L'équilibre naît du relâchement.",
            es: "Soltar crea espacio. El equilibrio nace de soltar."
        },
        prompt: {
            ko: "오늘은 하나를 내려놓는 연습을 해보세요.",
            en: "Practice letting go of one thing today.",
            ja: "今日は一つ手放す練習をしてみましょう。",
            fr: "Entraînez-vous à lâcher une chose aujourd'hui.",
            es: "Practica soltar algo hoy."
        },
        tags: ["attachment", "balance"]
    }
];

let currentLang = localStorage.getItem('siteLanguage') || 'ko';
if (!uiText[currentLang]) {
    currentLang = 'ko';
}

let currentQuote = quotes[0];

function getLocalizedText(value, lang) {
    if (!value) {
        return "";
    }
    return value[lang] || value.ko || "";
}

function applyTranslations(lang) {
    const dict = uiText[lang] || uiText.ko;
    Object.keys(dict).forEach((key) => {
        if (key.endsWith('-placeholder')) {
            return;
        }
        const el = document.getElementById(key);
        if (el) {
            el.textContent = dict[key];
        }
    });

    const nameInput = document.getElementById('name');
    const quoteInput = document.getElementById('quote');
    if (nameInput) {
        nameInput.placeholder = dict["name-placeholder"] || nameInput.placeholder;
    }
    if (quoteInput) {
        quoteInput.placeholder = dict["quote-placeholder"] || quoteInput.placeholder;
    }

    document.documentElement.lang = lang;
}

function getPhilosopherLine(quote, lang) {
    const profile = philosophers[quote.philosopherId];
    if (!profile) {
        return "";
    }
    const name = getLocalizedText(profile.name, lang);
    const details = [
        getLocalizedText(profile.life, lang),
        getLocalizedText(profile.origin, lang),
        getLocalizedText(profile.trait, lang)
    ].filter(Boolean);

    if (!details.length) {
        return name;
    }

    return `${name} (${details.join(", ")})`;
}

function renderQuote(quote) {
    const quoteText = getLocalizedText(quote.text, currentLang);
    const philosopherLine = getPhilosopherLine(quote, currentLang);
    quoteDisplay.innerHTML = `<p>"${quoteText}"</p><p class="philosopher">- ${philosopherLine}</p>`;

    if (quoteInsight) {
        quoteInsight.textContent = getLocalizedText(quote.insight, currentLang) || uiText[currentLang]["meta-insight-title"];
    }
    if (quotePrompt) {
        quotePrompt.textContent = getLocalizedText(quote.prompt, currentLang) || uiText[currentLang]["meta-prompt-title"];
    }
    if (topicTags) {
        topicTags.innerHTML = "";
        const labels = tagLabels[currentLang] || tagLabels.ko;
        (quote.tags || []).forEach((tag) => {
            const span = document.createElement("span");
            span.textContent = labels[tag] || tag;
            topicTags.appendChild(span);
        });
    }
}

function generateQuote() {
    currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
    renderQuote(currentQuote);
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('siteLanguage', lang);
    applyTranslations(lang);
    renderQuote(currentQuote);
}

applyTranslations(currentLang);
if (languageSelect) {
    languageSelect.value = currentLang;
    languageSelect.addEventListener('change', (event) => {
        setLanguage(event.target.value);
    });
}

// Generate a quote on initial page load
generateQuote();

// Add a click event listener to the button to generate a new quote
generateQuoteBtn.addEventListener('click', generateQuote);

if (quoteForm) {
    quoteForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(quoteForm);
        const message = messages[currentLang] || messages.ko;
        formStatus.textContent = message.sending;

        try {
            const response = await fetch(quoteForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                formStatus.textContent = message.success;
                quoteForm.reset();
                return;
            }

            formStatus.textContent = message.failure;
        } catch (error) {
            formStatus.textContent = message.network;
        }
    });
}
