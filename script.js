const { useState, useEffect } = React;

const copy = {
  es: {
    langName: 'Español',
    brand: 'Spinka bez spinki',
    brandAlt: 'Sin broche, sin pose',
    nav: { about: 'Quién soy', assessment: 'Nivel de inglés', book: 'Conversemos' },
    hero: {
      eyebrow: 'Spinka bez spinki · Sin broche, sin pose',
      title: 'Mujer del mundo que hizo hogar en México y en Islandia.',
      lede:
        'Hablo directo y con apertura. Vivo entre culturas, lenguas y climas, y uso esa mezcla para crear conversaciones honestas y cálidas.',
      ctas: { primary: 'Cuéntame de tu idea', secondary: 'Mi recorrido' },
      stats: [
        { stat: '10 años', label: 'viviendo en México' },
        { stat: 'Islandia', label: 'capítulo que me marcó' },
        { stat: 'Valores', label: 'comunicación directa + apertura' },
      ],
      card: {
        title: 'Qué hay detrás del nombre',
        bullets: [
          'Spinka bez spinki: en polaco, sin broche, sin pose. Tal como hablo.',
          'En español lo imagino como “Sin broche, sin pose”: informal, cercana, honesta.',
          'Conecto personas y proyectos con transparencia y calidez bilingüe.',
        ],
        badge: 'Historias reales, cero máscaras',
      },
    },
    assessment: {
      eyebrow: 'Nivel de inglés',
      title: 'Autochequeo de 30 preguntas',
      body: 'Califica qué tan cierto es cada enunciado para estimar tu nivel actual. Respuestas honestas dan mejor señal.',
      badge: '30 checks rápidos',
      scaleLabel: 'Elige la opción que mejor te describe',
      scale: ['Nada seguro', 'Con ayuda', 'A veces', 'Cómodamente', 'Con fluidez'],
      submit: 'Calcular mi nivel',
      reset: 'Borrar respuestas',
      progress: 'Respondidas',
      pending: 'Responde las 30 para ver tu nivel.',
      resultTitle: 'Resultado',
      levelDescriptions: {
        A1: 'A1 Inicial: palabras y frases básicas. Refuerza vocabulario y escucha.',
        A2: 'A2 Elemental: manejas tareas simples. Suma vocabulario diario y estructura.',
        B1: 'B1 Intermedio: cómodo en temas rutinarios. Practica precisión y fluidez.',
        B2: 'B2 Intermedio alto: listo para trabajar con algunos huecos. Pulir matices e idioms.',
        C1: 'C1 Avanzado: fluido y efectivo. Mejora estilo, claridad y términos especializados.',
      },
    },
    program: {
      eyebrow: 'Quién soy',
      title: 'Conecto culturas con una voz directa y cercana.',
      body: 'Soy una mujer polaca que adoptó México por una década y encontró otra casa en Islandia. Comparto lo que pienso sin rodeos y celebro la apertura para crear confianza.',
      pillars: [
        { title: 'Mujer del mundo', body: 'Combino raíces polacas con miradas latinoamericana y nórdica.' },
        { title: 'México (10 años)', body: 'Aprendí a contar historias con color, humor y cercanía.' },
        { title: 'Islandia', body: 'Me enseñó calma, resiliencia y conversaciones sin rodeos.' },
      ],
    },
    booking: {
      eyebrow: 'Hablemos',
      title: 'Cuéntame de ti o de tu idea.',
      body: 'Escríbeme y armamos una conversación breve. Respondo con la misma claridad que ves aquí.',
      note: 'También puedes escribirme directo a',
      labels: {
        name: 'Nombre',
        email: 'Correo',
        company: 'Proyecto o rol',
        goal: 'Tema',
        times: 'Horarios',
        placeholderName: 'Tu nombre',
        placeholderEmail: 'tu@correo.com',
        placeholderCompany: 'Proyecto o contexto',
        placeholderGoal: '¿Sobre qué te gustaría hablar?',
        placeholderTimes: 'Días y horarios que te acomoden',
      },
      cta: 'Enviar mensaje',
      hint: 'Abrirá tu correo con el mensaje listo para enviar.',
    },
    testimonials: {
      eyebrow: 'Notas personales',
      title: 'Lo que me define hoy.',
      quotes: [
        { text: '“Me muevo entre idiomas y culturas sin perder mi voz propia.”', author: 'Mujer del mundo' },
        { text: '“Diez años en México me enseñaron cercanía y ritmo.”', author: 'Ciudadana adoptada' },
        { text: '“Islandia me regaló calma y conversaciones transparentes.”', author: 'Amante del norte' },
      ],
    },
    footer: {
      contactLine: 'Comunicación directa • Apertura total • Dos hogares, muchas historias',
    },
  },
  en: {
    langName: 'English',
    brand: 'Spinka bez spinki',
    brandAlt: 'Spanish: “Sin broche, sin pose”',
    nav: { about: 'About me', assessment: 'English level', book: 'Let’s talk' },
    hero: {
      eyebrow: 'Spinka bez spinki · Spanish: “Sin broche, sin pose”',
      title: 'Woman of the world who built home in Mexico and Iceland.',
      lede:
        'I speak with directness and openness. I move between cultures, languages, and climates, and use that mix to start honest, warm conversations.',
      ctas: { primary: 'Tell me your idea', secondary: 'See my path' },
      stats: [
        { stat: '10 years', label: 'living in Mexico' },
        { stat: 'Iceland', label: 'a chapter that shaped me' },
        { stat: 'Values', label: 'direct communication + openness' },
      ],
      card: {
        title: 'What the name means',
        bullets: [
          'Spinka bez spinki means “hair clip without the clip” in Polish — unpinned, unposed.',
          'In Spanish I imagine it as “Sin broche, sin pose”: informal, warm, honest.',
          'I connect people and projects with clear words and bilingual empathy.',
        ],
        badge: 'Real stories, zero masks',
      },
    },
    assessment: {
      eyebrow: 'English level',
      title: '30-question self check',
      body: 'Rate how true each statement feels to estimate your current English strength. Honest answers give the best signal.',
      badge: '30 quick checks',
      scaleLabel: 'Pick the option that fits you best',
      scale: ['Not at all', 'With help', 'Sometimes', 'Comfortably', 'Fluently'],
      submit: 'Calculate my level',
      reset: 'Clear answers',
      progress: 'Answered',
      pending: 'Answer all 30 to unlock your level.',
      resultTitle: 'Result',
      levelDescriptions: {
        A1: 'A1 Beginner: basic words and phrases. Strengthen vocabulary and listening.',
        A2: 'A2 Elementary: can handle simple tasks. Grow everyday words and structure.',
        B1: 'B1 Intermediate: comfortable in routine topics. Practice accuracy and longer turns.',
        B2: 'B2 Upper-intermediate: work-ready with some slips. Polish nuance and idioms.',
        C1: 'C1 Advanced: fluent and flexible. Refine style, clarity, and specialized terms.',
      },
    },
    program: {
      eyebrow: 'About me',
      title: 'Bridging cultures with a clear, candid voice.',
      body: 'I am a Polish woman who made Mexico home for a decade and found another in Iceland. I share what I think without circling around it and invite openness to build trust.',
      pillars: [
        { title: 'Woman of the world', body: 'Polish roots with Latin American warmth and a Nordic gaze.' },
        { title: 'Mexico (10 years)', body: 'I learned to tell stories with color, humor, and closeness.' },
        { title: 'Iceland', body: 'It taught me calm, resilience, and conversations without fluff.' },
      ],
    },
    booking: {
      eyebrow: 'Let’s talk',
      title: 'Tell me about you or your idea.',
      body: 'Send a note and we’ll set a quick chat. Expect the same clarity you see here.',
      note: 'You can also write me at',
      labels: {
        name: 'Name',
        email: 'Email',
        company: 'Project or role',
        goal: 'Topic',
        times: 'Times',
        placeholderName: 'Your name',
        placeholderEmail: 'you@email.com',
        placeholderCompany: 'Project or context',
        placeholderGoal: 'What do you want to talk about?',
        placeholderTimes: 'Days and times that work for you',
      },
      cta: 'Send message',
      hint: 'Opens your email app with the message pre-filled.',
    },
    testimonials: {
      eyebrow: 'Personal notes',
      title: 'What shapes me now.',
      quotes: [
        { text: '“I move across languages and cultures without losing my own voice.”', author: 'Woman of the world' },
        { text: '“Ten years in Mexico taught me closeness and rhythm.”', author: 'Adopted local' },
        { text: '“Iceland gifted me calm and transparent conversations.”', author: 'North lover' },
      ],
    },
    footer: {
      contactLine: 'Direct words • Open heart • Two homes, many stories',
    },
  },
  pl: {
    langName: 'Polski',
    brand: 'Spinka bez spinki',
    brandAlt: 'Hiszpańska wersja: “Sin broche, sin pose”',
    nav: { about: 'O mnie', assessment: 'Poziom angielskiego', book: 'Porozmawiajmy' },
    hero: {
      eyebrow: 'Spinka bez spinki · Hiszpańska wersja: “Sin broche, sin pose”',
      title: 'Kobieta świata, która zbudowała dom w Meksyku i na Islandii.',
      lede:
        'Mówię wprost i z otwartością. Poruszam się między kulturami, językami i klimatami, a tę mieszankę zamieniam w szczere, ciepłe rozmowy.',
      ctas: { primary: 'Opowiedz o swoim pomyśle', secondary: 'Zobacz moją drogę' },
      stats: [
        { stat: '10 lat', label: 'życia w Meksyku' },
        { stat: 'Islandia', label: 'rozdział, który mnie ukształtował' },
        { stat: 'Wartości', label: 'bezpośredniość + otwartość' },
      ],
      card: {
        title: 'Co kryje nazwa',
        bullets: [
          'Spinka bez spinki: bez upięcia, bez pozy. Taka jestem w rozmowie.',
          'Po hiszpańsku wyobrażam to sobie jako “Sin broche, sin pose”: swobodnie i szczerze.',
          'Łączę ludzi i projekty jasnymi słowami i dwujęzyczną empatią.',
        ],
        badge: 'Prawdziwe historie, zero masek',
      },
    },
    assessment: {
      eyebrow: 'Poziom angielskiego',
      title: 'Autotest 30 pytań',
      body: 'Oceń na ile każdy opis pasuje do Ciebie, żeby oszacować obecny poziom angielskiego. Szczere odpowiedzi dają najlepszy obraz.',
      badge: '30 szybkich pytań',
      scaleLabel: 'Wybierz opcję najbliższą Tobie',
      scale: ['Wcale', 'Z pomocą', 'Czasami', 'Swobodnie', 'Biegle'],
      submit: 'Policz mój poziom',
      reset: 'Wyczyść odpowiedzi',
      progress: 'Uzupełnione',
      pending: 'Odpowiedz na wszystkie 30, aby zobaczyć wynik.',
      resultTitle: 'Wynik',
      levelDescriptions: {
        A1: 'A1 Początkujący: podstawowe słowa i zwroty. Wzmacniaj bazę i słuchanie.',
        A2: 'A2 Podstawowy: radzisz sobie w prostych sytuacjach. Dodaj słownictwo i struktury.',
        B1: 'B1 Średni: swobodny w codziennych tematach. Ćwicz poprawność i dłuższe wypowiedzi.',
        B2: 'B2 Wyższy średni: gotowy do pracy z drobnymi błędami. Szlifuj niuanse i idiomy.',
        C1: 'C1 Zaawansowany: płynny i elastyczny. Dopieszczaj styl, precyzję i słownictwo specjalistyczne.',
      },
    },
    program: {
      eyebrow: 'O mnie',
      title: 'Łączę kultury z jasnym, szczerym głosem.',
      body: 'Jestem Polką, która spędziła dekadę w Meksyku i znalazła drugi dom na Islandii. Mówię wprost, zachęcam do otwartości i tak buduję zaufanie.',
      pillars: [
        { title: 'Kobieta świata', body: 'Polskie korzenie, latynoamerykańskie ciepło i nordyckie spojrzenie.' },
        { title: 'Meksyk (10 lat)', body: 'Nauczył mnie opowieści z kolorem, humorem i bliskością.' },
        { title: 'Islandia', body: 'Dała mi spokój, odporność i rozmowy bez owijania w bawełnę.' },
      ],
    },
    booking: {
      eyebrow: 'Porozmawiajmy',
      title: 'Napisz kilka słów o sobie lub pomyśle.',
      body: 'Wyślij wiadomość, a umówimy krótką rozmowę. Odpowiem z tą samą klarownością, którą tu widzisz.',
      note: 'Możesz też napisać na',
      labels: {
        name: 'Imię',
        email: 'E-mail',
        company: 'Projekt lub rola',
        goal: 'Temat',
        times: 'Godziny',
        placeholderName: 'Twoje imię',
        placeholderEmail: 'ty@email.com',
        placeholderCompany: 'Projekt lub kontekst',
        placeholderGoal: 'O czym chcesz porozmawiać?',
        placeholderTimes: 'Dni i godziny, które Ci pasują',
      },
      cta: 'Wyślij wiadomość',
      hint: 'Otworzy Twoją aplikację e-mail z gotową treścią.',
    },
    testimonials: {
      eyebrow: 'Osobiste notatki',
      title: 'Co mnie dziś określa.',
      quotes: [
        { text: '“Poruszam się między językami i kulturami, nie tracąc własnego głosu.”', author: 'Kobieta świata' },
        { text: '“Dziesięć lat w Meksyku nauczyło mnie bliskości i rytmu.”', author: 'Adoptowana mieszkanka' },
        { text: '“Islandia dała mi spokój i przejrzyste rozmowy.”', author: 'Miłośniczka północy' },
      ],
    },
    footer: {
      contactLine: 'Bezpośredni język • Otwarte serce • Dwa domy, wiele historii',
    },
  },
};

const emailAddress = 'hello@spinkabezspinki.com';

const assessmentQuestions = [
  { id: 1, text: 'I can introduce myself and share basic personal details.' },
  { id: 2, text: 'I understand simple everyday questions when spoken slowly.' },
  { id: 3, text: 'I can write short messages or emails about routine matters.' },
  { id: 4, text: 'I can talk about my hobbies and interests in simple terms.' },
  { id: 5, text: 'I can follow directions to get to a location.' },
  { id: 6, text: 'I can understand the main idea of short news articles.' },
  { id: 7, text: 'I can describe past experiences using clear verb tenses.' },
  { id: 8, text: 'I can compare options using comparative or superlative forms.' },
  { id: 9, text: 'I can handle small talk about weather, plans, or work.' },
  { id: 10, text: 'I can ask for clarification politely when I do not understand.' },
  { id: 11, text: 'I can summarize the plot of a movie or series.' },
  { id: 12, text: 'I can explain a process or set of steps clearly.' },
  { id: 13, text: 'I can participate in a meeting and share my opinion.' },
  { id: 14, text: 'I can understand most podcasts spoken at a natural pace.' },
  { id: 15, text: 'I can negotiate timelines or scope in a work setting.' },
  { id: 16, text: 'I can read and understand formal documents or contracts.' },
  { id: 17, text: 'I can write clear emails with very few grammar mistakes.' },
  { id: 18, text: 'I can use phrasal verbs naturally in conversation.' },
  { id: 19, text: 'I can recognize and correct my own grammar errors.' },
  { id: 20, text: 'I can switch between formal and informal tone appropriately.' },
  { id: 21, text: 'I can speak for several minutes without searching for words.' },
  { id: 22, text: 'I can understand different accents without subtitles.' },
  { id: 23, text: 'I can express nuance, humor, or sarcasm accurately.' },
  { id: 24, text: 'I can lead a presentation confidently in English.' },
  { id: 25, text: 'I can adapt vocabulary to specialized topics I know.' },
  { id: 26, text: 'I can ask probing questions to keep a conversation going.' },
  { id: 27, text: 'I can paraphrase what someone said to confirm understanding.' },
  { id: 28, text: 'I can understand idiomatic expressions in context.' },
  { id: 29, text: 'I can write a concise summary of a complex text.' },
  { id: 30, text: 'I can mentor or coach others in English on language use.' },
];

function Hero({ t }) {
  return (
    <header className="hero">
      <nav className="top-nav">
        <div className="logo">{t.brand}</div>
        <div className="nav-actions">
          <a className="ghost" href="#assessment">{t.nav.assessment}</a>
          <a className="ghost" href="#about">{t.nav.about}</a>
          <a className="ghost" href="#booking">{t.nav.book}</a>
        </div>
      </nav>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="lede">{t.hero.lede}</p>
          <p className="brand-alt">{t.brandAlt}</p>
          <div className="cta-row">
            <a className="btn primary" href="#booking">{t.hero.ctas.primary}</a>
            <a className="btn ghost" href="#program">{t.hero.ctas.secondary}</a>
            <a className="btn ghost" href="#assessment">{t.nav.assessment}</a>
          </div>
          <div className="hero-stats">
            {t.hero.stats.map((item, idx) => (
              <div key={idx}>
                <span className="stat">{item.stat}</span>
                <span className="label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-card">
          <div className="card-header">{t.hero.card.title}</div>
          <ul>
            {t.hero.card.bullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
          <div className="badge">{t.hero.card.badge}</div>
        </div>
      </div>
    </header>
  );
}

function Program({ t }) {
  return (
    <section id="program" className="section grid">
      <div>
        <p className="eyebrow">{t.program.eyebrow}</p>
        <h2>{t.program.title}</h2>
        <p className="body">{t.program.body}</p>
      </div>
      <div className="pillars">
        {t.program.pillars.map((pillar, idx) => (
          <div key={idx} className="pillar">
            <h3>{pillar.title}</h3>
            <p>{pillar.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Assessment({ t }) {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const totalQuestions = assessmentQuestions.length;
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const handleSelect = (id, value) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: value };
      setResult(null);
      return next;
    });
  };

  const scoreToLevel = (score) => {
    const ratio = score / (totalQuestions * 5);
    if (ratio < 0.33) return 'A1';
    if (ratio < 0.5) return 'A2';
    if (ratio < 0.68) return 'B1';
    if (ratio < 0.83) return 'B2';
    return 'C1';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (answeredCount !== totalQuestions) return;

    const totalScore = assessmentQuestions.reduce(
      (sum, question) => sum + (answers[question.id] || 0),
      0
    );
    const level = scoreToLevel(totalScore);
    const maxScore = totalQuestions * 5;
    const percent = Math.round((totalScore / maxScore) * 100);
    setResult({ totalScore, level, percent });
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
  };

  return (
    <section id="assessment" className="section assessment">
      <div className="assessment-header">
        <div>
          <p className="eyebrow">{t.assessment.eyebrow}</p>
          <h2>{t.assessment.title}</h2>
          <p className="body">{t.assessment.body}</p>
          <div className="assessment-badges">
            <span className="pill">{t.assessment.badge}</span>
            <span className="pill soft">{t.assessment.scaleLabel}</span>
          </div>
        </div>
        <div className="assessment-result">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <div className="progress-meta">
            <span>
              {t.assessment.progress}: {answeredCount}/{totalQuestions}
            </span>
            <span>{progressPercent}%</span>
          </div>
          {result ? (
            <div className="result-level">
              <span className="level-chip">{result.level}</span>
              <div>
                <div className="result-title">{t.assessment.resultTitle}</div>
                <p className="result-desc">{t.assessment.levelDescriptions[result.level]}</p>
                <div className="result-score">{result.percent}%</div>
              </div>
            </div>
          ) : (
            <p className="pending">{t.assessment.pending}</p>
          )}
        </div>
      </div>

      <form className="assessment-grid" onSubmit={handleSubmit}>
        {assessmentQuestions.map((question) => (
          <div key={question.id} className="question-card">
            <div className="question-meta">
              <span className="pill ghost">#{question.id}</span>
            </div>
            <p className="question-text">{question.text}</p>
            <div className="options">
              {t.assessment.scale.map((label, idx) => {
                const value = idx + 1;
                const selected = answers[question.id] === value;
                return (
                  <label key={value} className={`option ${selected ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={value}
                      checked={selected}
                      onChange={() => handleSelect(question.id, value)}
                    />
                    <span className="option-label">{label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
        <div className="assessment-actions">
          <div>
            <div className="progress-track small">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <div className="progress-meta small">
              {t.assessment.progress}: {answeredCount}/{totalQuestions}
            </div>
          </div>
          <div className="action-buttons">
            <button type="button" className="btn ghost" onClick={handleReset}>
              {t.assessment.reset}
            </button>
            <button type="submit" className="btn primary" disabled={answeredCount !== totalQuestions}>
              {t.assessment.submit}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

function Booking({ t }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const company = formData.get('company') || '';
    const goal = formData.get('goal') || '';
    const times = formData.get('times') || '';

    const subject = encodeURIComponent('Demo session request');
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany / role: ${company}\nGoal: ${goal}\nPreferred times: ${times}`
    );

    const mailto = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    window.location.href = mailto;
  };

  return (
    <section id="booking" className="section booking">
      <div className="booking-copy">
        <p className="eyebrow">{t.booking.eyebrow}</p>
        <h2>{t.booking.title}</h2>
        <p className="body">{t.booking.body}</p>
        <div className="contact-note">
          {t.booking.note} <a href={`mailto:${emailAddress}?subject=Demo%20session%20request`}>{emailAddress}</a>.
        </div>
      </div>
      <form className="card" onSubmit={handleSubmit}>
        <label>
          <span>{t.booking.labels.name}</span>
          <input type="text" name="name" placeholder={t.booking.labels.placeholderName} required />
        </label>
        <label>
          <span>{t.booking.labels.email}</span>
          <input type="email" name="email" placeholder={t.booking.labels.placeholderEmail} required />
        </label>
        <label>
          <span>{t.booking.labels.company}</span>
          <input type="text" name="company" placeholder={t.booking.labels.placeholderCompany} />
        </label>
        <label>
          <span>{t.booking.labels.goal}</span>
          <textarea
            name="goal"
            rows="3"
            placeholder={t.booking.labels.placeholderGoal}
            required
          ></textarea>
        </label>
        <label>
          <span>{t.booking.labels.times}</span>
          <input type="text" name="times" placeholder={t.booking.labels.placeholderTimes} />
        </label>
        <button className="btn primary" type="submit">{t.booking.cta}</button>
        <p className="form-hint">{t.booking.hint}</p>
      </form>
    </section>
  );
}

function Testimonials({ t }) {
  return (
    <section id="about" className="section testimonials">
      <div className="section-heading">
        <p className="eyebrow">{t.testimonials.eyebrow}</p>
        <h2>{t.testimonials.title}</h2>
      </div>
      <div className="testimonial-grid">
        {t.testimonials.quotes.map((quote, idx) => (
          <article key={idx} className="testimonial">
            <p className="quote">{quote.text}</p>
            <div className="meta">— {quote.author}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="logo">{t.brand}</div>
      <div className="footer-links">
        <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
        <span>{t.footer.contactLine}</span>
      </div>
    </footer>
  );
}

function LanguageSwitch({ lang, setLang }) {
  return (
    <div className="lang-switch">
      {Object.keys(copy).map((code) => (
        <button
          key={code}
          type="button"
          className={`chip ${lang === code ? 'active' : ''}`}
          onClick={() => setLang(code)}
          aria-label={`Switch language to ${copy[code].langName}`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [lang, setLang] = useState('es');
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="page">
      <div className="sticky-lang">
        <LanguageSwitch lang={lang} setLang={setLang} />
        <a className="chip link-chip" href="#assessment">{t.nav.assessment}</a>
      </div>
      <Hero t={t} />
      <main>
        <Program t={t} />
        <Assessment t={t} />
        <Booking t={t} />
        <Testimonials t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
