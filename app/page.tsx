import Link from "next/link";

const checklistItems = [
  "Define el posicionamiento único y el perfil de cliente ideal",
  "Diseña la propuesta de valor, upsells y programa de fidelización",
  "Estima costos, margen esperado y objetivos de ventas trimestrales",
  "Crea el embudo de marketing con metas semanales accionables",
  "Establece métricas de seguimiento y tablero de control automático"
];

const moduleHighlights = [
  {
    title: "Análisis del mercado",
    description:
      "Tamaño de mercado, segmentación del público objetivo y evaluación de competencia directa e indirecta." ,
    metric: "4 ejercicios guiados"
  },
  {
    title: "Diseño del producto digital",
    description:
      "Define características clave, roadmap de lanzamiento y backlog de contenidos premium listos para vender." ,
    metric: "Canvas editable"
  },
  {
    title: "Go-To-Market",
    description:
      "Plan de marketing operativo con calendario de campañas, inversión por canal y scripts listos para automatizar." ,
    metric: "90 días de acciones"
  }
];

const valueProposition = [
  {
    title: "Modelo financiero",
    details: "Simula ventas, suscripciones y escenarios con sensibilidad de precios y conversión."
  },
  {
    title: "Kit de marketing",
    details: "Mensajes clave, storytelling, tripwire y plantillas para email, redes sociales y webinars."
  },
  {
    title: "Panel de métricas",
    details: "Dashboard que consolida KPIs de adquisición, activación y retención semana a semana."
  }
];

export default function Page() {
  return (
    <main>
      <header>
        <span className="badge">Producto digital listo para vender</span>
        <h1>Blueprint 360º: lanza y monetiza en 30 días</h1>
        <p>
          Un sistema completo para validar, construir y vender un producto digital de alto margen.
          Incluye tablero financiero, plan de marketing, checklist de lanzamiento y plantillas de contenido
          en formatos Excel y Numbers.
        </p>
        <div className="downloads">
          <Link href="/assets/blueprint-producto-digital.xlsx" className="download-button">
            Descargar Excel (.xlsx)
          </Link>
          <Link
            href="/assets/blueprint-producto-digital.numbers"
            className="download-button secondary"
          >
            Descargar Numbers (.numbers)
          </Link>
        </div>
      </header>

      <section className="card">
        <h2>Qué resuelve</h2>
        <p>
          Obtén claridad sobre qué vender, a quién, cómo diferenciarte y qué resultados financieros esperar. Todo
          está conectado en un flujo lógico para pasar de idea a ventas sin perder tiempo en hojas en blanco.
        </p>
        <ul className="list">
          {checklistItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Componentes principales</h2>
        <div className="grid grid-3">
          {moduleHighlights.map((module) => (
            <article key={module.title} className="card">
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <strong>{module.metric}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Qué incluye el archivo</h2>
        <div className="grid grid-3">
          {valueProposition.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.details}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Cómo usarlo</h2>
        <p>
          Sigue la secuencia semanal, rellena los campos protegidos y revisa el tablero para saber exactamente qué
          tareas priorizar. Duplica las hojas para nuevas iteraciones y usa las métricas para presentar resultados a socios o inversores.
        </p>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Blueprint 360º. Hecho para emprendedores que buscan ingresos recurrentes.
      </footer>
    </main>
  );
}
