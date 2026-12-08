# ALJOGABA OS — Infrastructure Relationship Audit

Última revisión: 2026-12-08

## Fuente canónica pública
data/infrastructure.json mantiene los diagramas por módulo. data/systems.json y data/missions.json definen sistemas y rutas. El mapa no reemplaza los repositorios propietarios. Los detalles de administración se consultan en el directorio privado del titular, conforme al [modelo de identidad](IDENTITY_AUTHENTICATION_MODEL.md).

## Relaciones funcionales
- Perfil profesional: fuentes propias y derivados públicos en GitHub Pages; herramientas científicas de acceso gratuito con cita y código propietario.
- Familia EPISUIS: web en GitHub Pages y dominio propio; Vigilancia con Cloudflare Pages, Supabase y Resend; Producción con Cloudflare Workers y Supabase; Analítica privada local con R/Shiny/Quarto, importaciones autorizadas y SEDMX previsto.
- SwineEpiDataMx pertenece a la familia EPISUIS; conserva nodo técnico propio, portada Cloudflare Pages, base PostgreSQL/PostGIS privada e independiente y administración/exportación futuras. No confundir adscripción empresarial con cuenta de acceso ni permiso de uso de datos.
- DMX / SwineMolecular (2026-12-08): un nodo de navegación para conservar cinco sistemas del radar, no infraestructura compartida. DMX Public dispone de web y motor independientes, dashboard estático, análisis transitorio sin recepción de casos ni acceso a Supabase molecular. SwineMolecular conserva catálogo/curación, colaboración autorizada, Supabase y motor privado. Intercambio manual de snapshots autorizados. Entrada histórica redirige a DMX Public. Enlaces de portada exclusivamente; no rutas administrativas, credenciales ni datos privados. Nomenclature Lab fuera del runtime.
- Gestión de proyectos científicos: repositorios privados de proyectos, investigación, conocimiento aplicado y cuaderno; no publicar contenidos.
- Side Quests: recursos culturales propios y derivados públicos autorizados.

## Revisión
5 sistemas, 19 módulos, 4 herramientas, 36 rutas; 22 diagramas incluyen vistas complementarias. Mantener relaciones confirmadas, distinguir PLANNED, comprobar referencias de nodos y conservar composición visual. Sólo exponer información funcional necesaria. Los documentos públicos no duplican rutas de autenticación; no publicar datos, claves ni detalles administrativos. La revisión de fuentes no equivale a auditoría de cuentas ni prueba de navegación.

## Comprobación de publicación — 2026-12-08

Capturas del titular confirman portada con 5 sistemas, 19 módulos, 4 herramientas y 36 rutas, y ventana DMX / SwineMolecular con los cinco módulos diferenciados y dos enlaces de portada. La captura de Missions corresponde a SwineEpiDataMx; las rutas moleculares se comprobaron en data/missions.json, no mediante interacción visual. Se detectó y corrigió el mapa separado data/professional-ecosystem.json: rama académica distingue proveedores y recursos de DMX Public y SwineMolecular; Supabase queda únicamente en SwineMolecular respecto de esos productos. Sin rutas privadas ni métodos de acceso publicados en los nodos modificados. Validación estructural de IDs y aristas; no equivale a comprobar renderizado de la nueva versión ni navegación de enlaces. El titular señaló dificultad de zoom, desplazamiento y tamaño inicial de ventanas; revisar UX en sesión dedicada de Workstation, sin modificar estilos en esta intervención.
