// slides.jsx — 7 slides, 1080x1080, dark palette + orange accent
// Consistent system: header eyebrow (top), content block (middle),
// footer row with author + numbering (bottom). Same grid across all slides.

const C = {
  bg: '#0B0F14', // near-black with a hint of blue
  bgAlt: '#10151C', // slight variant for layered panels
  hair: 'rgba(255,255,255,0.08)',
  text: '#FFFFFF',
  textDim: 'rgba(255,255,255,0.62)',
  textFaint: 'rgba(255,255,255,0.36)',
  accent: '#FF6B1A', // orange accent
  accentDeep: '#E85A0C',
  accentSoft: 'rgba(255,107,26,0.14)',
};

// Shared shell: 1080x1080 frame, grid layout (header / body / footer).
// Every slide uses this so the visual system is identical.
function Slide({ n, total = 7, children, bg = C.bg, hideHeader = false, hideFooter = false }) {
  return (
    <div
      style={{
        width: 1080,
        height: 1080,
        background: bg,
        color: C.text,
        fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
        position: 'relative',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateRows: '88px 1fr 72px',
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '32px 72px 0',
          opacity: hideHeader ? 0 : 1,
        }}
      >
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: C.textDim,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ width: 24, height: 2, background: C.accent, display: 'inline-block' }} />
          Search Everywhere
        </div>
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.18em',
            color: C.textFaint,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {String(n).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      </div>

      {/* BODY */}
      <div style={{ padding: '0 72px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>{children}</div>

      {/* FOOTER */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 72px 32px',
          opacity: hideFooter ? 0 : 1,
        }}
      >
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: C.textDim,
          }}
        >
          Pablo Espinoza
        </div>
        {n < total ? (
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: C.accent,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            Seguí
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
              <path d="M0 6h20M15 1l5 5-5 5" stroke={C.accent} strokeWidth="2" strokeLinecap="square" />
            </svg>
          </div>
        ) : (
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: C.accent,
            }}
          >
            Guardá · Compartí
          </div>
        )}
      </div>
    </div>
  );
}

// ───────── Slide 1 — Portada ─────────
function Slide1() {
  return (
    <Slide n={1}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: C.accent,
          }}
        >
          Search Everywhere Optimization
        </div>

        <h1
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 106,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: '-0.035em',
            margin: 0,
            textWrap: 'balance',
          }}
        >
          Tu negocio <span style={{ color: C.accent }}>existe.</span>
          <br />
          Tu cliente
          <br />
          <span style={{ position: 'relative', display: 'inline-block' }}>
            no lo sabe.
            <span
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 10,
                height: 14,
                background: C.accent,
                zIndex: -1,
                opacity: 0.9,
              }}
            />
          </span>
        </h1>

        <div
          style={{
            maxWidth: 720,
            fontSize: 26,
            lineHeight: 1.35,
            color: C.textDim,
            fontWeight: 400,
          }}
        >
          El SEO cambió. Esto es lo que te cuesta no saberlo.
        </div>
      </div>
    </Slide>
  );
}

// ───────── Slide 2 — Dato de impacto ─────────
function Slide2() {
  const bars = [
    { name: 'Google', value: 8.5, label: '8.5B' },
    { name: 'Instagram', value: 6.5, label: '6.5B' },
    { name: 'ChatGPT', value: 1.0, label: '1B' },
  ];
  const max = 8.5;
  return (
    <Slide n={2}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
        <div>
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: C.textFaint,
              marginBottom: 18,
            }}
          >
            El tamaño del pastel
          </div>
          <h1
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            <span style={{ color: C.accent }}>45 mil millones</span>
            <br />
            de búsquedas diarias.
          </h1>
        </div>

        {/* Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {bars.map((b, i) => (
            <div key={b.name}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    color: C.text,
                  }}
                >
                  {b.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 34,
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: i === 0 ? C.accent : C.text,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {b.label}
                </div>
              </div>
              <div style={{ height: 14, background: 'rgba(255,255,255,0.06)', position: 'relative' }}>
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: `${(b.value / max) * 100}%`,
                    background: i === 0 ? C.accent : C.text,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: `1px solid ${C.hair}`,
            paddingTop: 22,
            fontSize: 24,
            lineHeight: 1.35,
            color: C.textDim,
            fontWeight: 500,
          }}
        >
          ¿Tu negocio aparece <span style={{ color: C.text, fontWeight: 700 }}>en alguno de los tres?</span>
        </div>
      </div>
    </Slide>
  );
}

// ───────── Slide 3 — El problema ─────────
function Slide3() {
  return (
    <Slide n={3}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: C.textFaint,
          }}
        >
          El problema
        </div>

        <h1
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 86,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            margin: 0,
            textWrap: 'balance',
          }}
        >
          La gente busca donde <span style={{ color: C.accent }}>vive,</span> no donde vos{' '}
          <span style={{ textDecoration: 'line-through', textDecorationColor: C.accent, textDecorationThickness: 6 }}>publicás</span>.
        </h1>

        <div
          style={{
            background: C.bgAlt,
            borderLeft: `4px solid ${C.accent}`,
            padding: '32px 36px',
            fontSize: 28,
            lineHeight: 1.4,
            color: C.text,
            fontWeight: 400,
          }}
        >
          Si solo estás en <span style={{ fontWeight: 700 }}>Google</span> (o solo en <span style={{ fontWeight: 700 }}>Instagram</span>), sos{' '}
          <span style={{ color: C.accent, fontWeight: 700 }}>invisible</span> para el resto.
        </div>

        {/* Icons row showing the "everywhere" */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {['Google', 'Instagram', 'ChatGPT', 'TikTok', 'YouTube', 'Maps'].map((p, i) => (
            <div
              key={p}
              style={{
                padding: '10px 18px',
                border: `1px solid ${i < 2 ? C.accent : C.hair}`,
                color: i < 2 ? C.accent : C.textDim,
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: '0.04em',
                background: i < 2 ? C.accentSoft : 'transparent',
              }}
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}

// ───────── Slide 4 — El cambio de juego ─────────
function Slide4() {
  return (
    <Slide n={4}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: C.textFaint,
          }}
        >
          El cambio de juego
        </div>

        <h1
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            margin: 0,
            textWrap: 'balance',
          }}
        >
          Ya no buscan{' '}
          <span style={{ color: C.textFaint, textDecoration: 'line-through', textDecorationColor: C.accent, textDecorationThickness: 5 }}>
            servicios
          </span>
          .
          <br />
          Buscan <span style={{ color: C.accent }}>soluciones.</span>
        </h1>

        {/* ANTES / AHORA comparison */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div
            style={{
              background: C.bgAlt,
              padding: '28px 28px 32px',
              border: `1px solid ${C.hair}`,
            }}
          >
            <div
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: C.textFaint,
                marginBottom: 18,
              }}
            >
              Antes
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 22,
                fontWeight: 500,
                lineHeight: 1.35,
                color: C.textDim,
              }}
            >
              <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 18, marginRight: 6, color: C.textFaint }}>🔍</span>
              "consultoría financiera Paraguay"
            </div>
          </div>
          <div
            style={{
              background: C.accent,
              padding: '28px 28px 32px',
              color: '#1A0E00',
            }}
          >
            <div
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#1A0E00',
                marginBottom: 18,
              }}
            >
              Ahora
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 22,
                fontWeight: 600,
                lineHeight: 1.35,
                color: '#1A0E00',
              }}
            >
              "cómo ordeno mi negocio si no tengo flujo de caja"
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: 22,
            lineHeight: 1.4,
            color: C.textDim,
            fontWeight: 400,
            maxWidth: 820,
          }}
        >
          El cliente escribe como habla. Si tu contenido no responde <span style={{ color: C.text, fontWeight: 600 }}>cómo él pregunta</span>, no te encuentra.
        </div>
      </div>
    </Slide>
  );
}

// ───────── Slide 5 — Las 3 acciones ─────────
function Slide5() {
  const items = [
    {
      title: 'Completá tu perfil de Google Business',
      body: 'Al 100%. Fotos reales, horarios, categorías, reseñas. Sin esto, en Maps no existís.',
    },
    {
      title: 'Tu bio dice el problema que resolvés',
      body: '"Ayudo a dueños de negocio a conseguir más clientes sin depender del boca a boca."',
    },
    {
      title: 'Publicá 1 pieza que responda una pregunta real de tu cliente',
      body: 'No lo que querés vender: lo que él escribiría en Google o ChatGPT.',
    },
  ];
  return (
    <Slide n={5}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 44 }}>
        <div>
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: C.textFaint,
              marginBottom: 18,
            }}
          >
            Acción
          </div>
          <h1
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            <span style={{ color: C.accent }}>3 cosas</span> que podés hacer
            <br />
            esta semana.
          </h1>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {items.map((it, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '96px 1fr',
                gap: 28,
                alignItems: 'start',
                padding: '22px 0',
                borderTop: i === 0 ? `1px solid ${C.hair}` : 'none',
                borderBottom: `1px solid ${C.hair}`,
              }}
            >
              <div
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 72,
                  fontWeight: 800,
                  lineHeight: 0.9,
                  color: C.accent,
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: '-0.04em',
                }}
              >
                0{i + 1}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 26,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: C.text,
                    marginBottom: 8,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {it.title}
                </div>
                <div
                  style={{
                    fontSize: 19,
                    lineHeight: 1.45,
                    color: C.textDim,
                    fontWeight: 400,
                  }}
                >
                  {it.body}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}

// ───────── Slide 6 — Diagnóstico ─────────
function Slide6() {
  return (
    <Slide n={6}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 64, justifyContent: 'center', height: '100%' }}>
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: C.textFaint,
          }}
        >
          Diagnóstico · 5 minutos
        </div>

        <h1
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 108,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: '-0.035em',
            margin: 0,
            textWrap: 'balance',
          }}
        >
          Buscate
          <br />
          como si fueras
          <br />
          <span style={{ color: C.accent }}>tu cliente.</span>
        </h1>

        <div
          style={{
            fontSize: 26,
            lineHeight: 1.4,
            color: C.textDim,
            fontWeight: 400,
            maxWidth: 820,
          }}
        >
          Escribí tu servicio + ciudad en Google, Instagram y ChatGPT.
        </div>

        {/* The three search boxes */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          {['Google', 'Instagram', 'ChatGPT'].map((p) => (
            <div
              key={p}
              style={{
                border: `1px solid ${C.hair}`,
                background: C.bgAlt,
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="8" cy="8" r="5.5" stroke={C.accent} strokeWidth="2" />
                <path d="M12 12l4 4" stroke={C.accent} strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: C.textDim,
                  letterSpacing: '0.02em',
                }}
              >
                tu servicio + ciudad
              </div>
              <div
                style={{
                  marginLeft: 'auto',
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: C.textFaint,
                }}
              >
                {p}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 28,
            fontWeight: 700,
            color: C.text,
            letterSpacing: '-0.01em',
          }}
        >
          ¿Qué encontraste?
        </div>
      </div>
    </Slide>
  );
}

// ───────── Slide 7 — Cierre ─────────
function Slide7() {
  return (
    <Slide n={7}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
        <div
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: C.accent,
          }}
        >
          Para cerrar
        </div>

        <h1
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 124,
            fontWeight: 900,
            lineHeight: 0.94,
            letterSpacing: '-0.04em',
            margin: 0,
          }}
        >
          Las reglas
          <br />
          <span style={{ color: C.accent }}>cambiaron.</span>
        </h1>

        <div
          style={{
            fontSize: 28,
            lineHeight: 1.35,
            color: C.textDim,
            fontWeight: 400,
            maxWidth: 780,
          }}
        >
          El que entiende esto hoy, <span style={{ color: C.text, fontWeight: 700 }}>gana visibilidad mañana.</span>
        </div>

        {/* CTA block */}
        <div
          style={{
            background: C.accent,
            color: '#0B0600',
            padding: '32px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
            }}
          >
            ↓ Te mando el checklist
          </div>
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 34,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            Comentá{' '}
            <span
              style={{
                background: '#0B0F14',
                color: C.accent,
                padding: '2px 12px',
                display: 'inline-block',
              }}
            >
              VISIBILIDAD
            </span>
          </div>
          <div
            style={{
              fontSize: 18,
              lineHeight: 1.3,
              fontWeight: 500,
              opacity: 0.85,
            }}
          >
            y te mando el checklist completo para aparecer en Google, Instagram y ChatGPT.
          </div>
        </div>
      </div>
    </Slide>
  );
}

Object.assign(window, { Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide });
