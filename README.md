# ALJOGABA OS · Research Workstation

Estación de mando y navegación del ecosistema científico y profesional de **Alberto Jorge Galindo Barboza**.

**Live:** https://aljogaba-academico.github.io/workstation/

## Propósito

ALJOGABA OS responde cuatro preguntas operativas:

1. ¿Qué sistema, módulo o herramienta debo usar?
2. ¿Dónde vive cada componente técnico?
3. ¿Cómo se relacionan los sistemas y su infraestructura?
4. ¿Qué identidad conceptual y proveedor sostienen cada recurso?

La workstation **no sustituye las fuentes canónicas** de EPISUIS, DiseasesMapMx, Perfil profesional o Gestión de proyectos científicos. Es una capa pública de orientación, navegación y memoria operativa. Registra infraestructura y rutas de uso, no los proyectos científicos concretos, sus hipótesis, metodologías, datos ni resultados.

## Inventario canónico

- **5 Systems**
- **19 Modules**
- **4 Tools**
- **36 Mission Routes**

Los contadores se derivan de los archivos de datos; no se mantienen manualmente en la interfaz. Se conservan los cinco sistemas y su composición visual; los módulos y rutas se amplían en sus fuentes canónicas sin rediseñar el radar.

### Systems

1. **Perfil profesional** — Web profesional, Herramientas, CV canónico, Notas técnicas.
2. **EPISUIS** — Web EPISUIS, Vigilancia EPISUIS, EPISUIS Producción y EPISUIS Analítica (prototipo local privado). SwineEpiDataMx integra esta familia de productos y conserva un nodo técnico propio.
3. **DMX / SwineMolecular** — nodo de navegación molecular: DMX Public (portal, dashboard y análisis independiente); SwineMolecular (catálogo/curación y colaboración autorizada). Productos separados, intercambio manual de snapshots autorizados.
4. **Gestión de proyectos científicos** — Proyectos territoriales, Investigación académica, Conocimiento científico aplicado y Cuaderno de trabajo.
5. **SwineEpiDataMx** — Administración y documentación, Infraestructura de datos. Producto de la familia EPISUIS con infraestructura de datos privada independiente y portada pública en Cloudflare Pages; investigación y datos autorizados separados de la oferta tecnológica; administración autenticada pendiente.

### Tools

- SIPRO-Porcino
- Epi 2×2
- DIMUPorcino
- FASTAudit

Las cuatro herramientas se encuentran en desarrollo y validación (`-dev`), son de acceso público gratuito con cita y mantienen código propietario según sus respectivas licencias. El estado de desarrollo no significa acceso restringido. El repositorio de cada herramienta conserva la versión, manual y expediente canónicos; Workstation sólo orienta y enlaza. GitHub, Mermaid, Python, Quarto, QGIS, Supabase y tecnologías equivalentes pertenecen a infraestructura/Engine Room, no al contador de Tools.

## Componentes principales

- **Mission Control** — rutas de trabajo.
- **System Map / Long Range Scanner** — radar y arquitectura.
- **Toolbox** — herramientas científicas propias.
- **Module Infrastructure** — relaciones auditadas por módulo.
- **Command Terminal** — navegación alternativa sin shell real.
- **Engine Room / Tech Core** — tecnologías del ecosistema.
- **Output Bay** — salidas derivadas.
- **Local Ops** — comandos locales seguros.
- **Side Quests** — proyectos no-core.
- **Emergency Protocol** — Easter egg teatral protegido, sin operaciones de datos.

## v0.5 — Deep Space Operations

v0.5 añade una capa opcional de ambientación e interacción sin modificar el núcleo funcional:

- CRT y selector de fósforo;
- audio UI, COMMS, ambient hum y volumen maestro;
- Command Terminal;
- zoom/FIT y calibración del radar;
- glitches controlados;
- Emergency Protocol / Self Destruct;
- favicon `A>`;
- tuning responsivo para touch/móvil.

Regla de diseño:

> **Operación primero → ambientación después → Easter eggs al fondo.**

La especificación y comportamiento detallado de esta capa viven únicamente en:

`docs/DEEP_SPACE_OPERATIONS.md`

## Responsive baseline

La composición principal sigue siendo escritorio. En móvil/tablet se aplica una capa de adaptación, no un producto paralelo.

Criterios actuales:

- ventanas contenidas dentro del viewport;
- `100dvh` y soporte de safe areas;
- controles táctiles ampliados;
- arrastre de ventanas deshabilitado en dispositivos de puntero grueso para evitar desplazamientos accidentales;
- cuadrícula compacta de accesos en teléfonos;
- START, taskbar, terminal, settings y COMMS adaptados a pantallas estrechas;
- START dispone de un área vertical scrollable independiente en móvil y landscape para que todas las opciones permanezcan accesibles;
- Mermaid conserva scroll horizontal cuando el diagrama requiere más espacio, en lugar de deformar el contenido;
- soporte de orientación vertical/horizontal y `prefers-reduced-motion`.

Archivos de esta capa:

- `assets/css/responsive-polish.css`
- `assets/js/responsive-polish.js`

## SEO / identidad pública

La URL canónica es:

`https://aljogaba-academico.github.io/workstation/`

La página identifica explícitamente a **Alberto Jorge Galindo Barboza** como autor/creador mediante:

- `<meta name="author">`;
- título y descripción SEO;
- canonical URL;
- Open Graph;
- Twitter Card;
- datos estructurados `schema.org` (`Person`, `WebSite`, `WebPage`);
- vínculo visible desde `About ALJOGABA OS` hacia el perfil profesional público;
- `robots.txt`;
- `sitemap.xml`.

No se utilizan `meta keywords` ni telemetría/analytics externos.

## Fuentes de datos

```text
data/
├── systems.json          # Systems y Modules
├── missions.json         # Mission Routes
├── tools.json            # Tools propias
├── workstation.json      # tecnologías, outputs, Local Ops y Side Quests
└── infrastructure.json   # única fuente canónica de relaciones por módulo y directorio de accesos
```

**Regla:** `data/infrastructure.json` es la **única fuente de verdad** de **Module Infrastructure**. `workstation.json` no mantiene una copia paralela de estas relaciones.

## Documentación canónica

El README funciona como **índice operativo**, no como duplicado de toda la documentación.

- `docs/INFRASTRUCTURE_RELATIONSHIP_AUDIT.md` — auditoría y justificación de relaciones de infraestructura.
- `docs/IDENTITY_AUTHENTICATION_MODEL.md` — diferencia entre cuentas, organizaciones, GitHub Apps, OAuth y rutas canónicas de autenticación; incluye la regla para no crear cuentas nuevas sin definir antes identidad y propietario.
- `docs/DEEP_SPACE_OPERATIONS.md` — especificación de la capa v0.5, audio, FX, terminal, radar y Easter eggs.
- `docs/github-pages.md` — publicación en GitHub Pages.

Cuando un detalle ya vive en uno de esos documentos, el README solo lo referencia.

## Arquitectura

```text
workstation/
├── index.html
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── README.md
├── LICENSE
├── assets/
│   ├── favicon.svg
│   ├── css/
│   │   ├── styles.css
│   │   ├── neon.css
│   │   ├── refinement.css
│   │   ├── deep-space.css
│   │   ├── v05-tuning.css
│   │   ├── self-destruct-v2.css
│   │   └── responsive-polish.css
│   └── js/
│       ├── app.js
│       ├── refinement.js
│       ├── boot.js
│       ├── deep-space.js
│       ├── hotfix-v05.js
│       ├── map-tuning.js
│       ├── audio-tuning.js
│       ├── ux-fixes.js
│       ├── self-destruct-v2.js
│       └── responsive-polish.js
├── data/
│   ├── systems.json
│   ├── missions.json
│   ├── tools.json
│   ├── workstation.json
│   └── infrastructure.json
└── docs/
    ├── github-pages.md
    ├── INFRASTRUCTURE_RELATIONSHIP_AUDIT.md
    ├── IDENTITY_AUTHENTICATION_MODEL.md
    └── DEEP_SPACE_OPERATIONS.md
```

## Regla operativa de documentación

> **Toda modificación estructural, funcional o de infraestructura debe actualizar su documentación canónica en el mismo cambio.**

Para evitar entropía documental:

1. `README.md` = índice operativo y estado general.
2. Un flujo detallado vive en **un solo documento canónico** dentro de `docs/`.
3. No se crean documentos nuevos si un documento existente puede absorber correctamente el cambio.
4. No se copian bloques completos entre README y `docs/`; se enlazan.
5. Código, datos y documentación deben describir el mismo estado operativo. Preservar la composición visual, navegación, componentes, estilos y comportamiento responsivo homologados; priorizar cambios de fuentes de datos y verificar la interfaz antes de aprobar un cambio visual. No introducir textos o elementos que rompan la jerarquía existente.

## Seguridad y privacidad del mapa

La publicación contiene identidades conceptuales, relaciones técnicas y enlaces públicos útiles. Las cuentas concretas de inicio de sesión, detalles de autenticación, administración y recuperación se conservan en un directorio operativo privado separado. No incluir credenciales, secretos, claves, rutas administrativas, datos reales ni detalles innecesarios. La retirada del contenido vigente no elimina copias o commits históricos; no se reescribió el historial.

## Licencia y derechos de uso

El código fuente propio de Workstation se mantiene bajo la [MIT License](LICENSE), incluido el permiso sobre documentación asociada que corresponda al texto MIT. Los permisos previamente concedidos se respetan sin revocación retroactiva.

Los contenidos originales independientes del software —textos editoriales, datos del ecosistema, identidad visual, nombre, logotipos y demás materiales de identidad— se reservan en la medida en que existan derechos propios y no hayan sido previamente licenciados. No se reivindican derechos sobre hechos, métodos generales ni materiales de terceros. Los componentes de terceros conservan sus licencias respectivas. Consultar el texto MIT; esta aclaración no restringe permisos MIT ya concedidos.

## Principio rector

> **ALJOGABA OS no es la fuente de verdad de los proyectos. Es el mapa de mando para encontrar las fuentes de verdad, entender sus dependencias y elegir la ruta correcta.**

---

**ALJOGABA OS · Research Workstation · v0.5**  
**Alberto Jorge Galindo Barboza**
