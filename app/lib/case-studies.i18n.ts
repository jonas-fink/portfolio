import type { Locale } from '../i18n/config';

// Per-slug DE/ES overrides for case-study prose. Any field omitted falls back to
// the English base in case-studies.ts. `sections` is replaced wholesale when
// provided — translate every section, in the same order as the English source.
export type CaseStudyTranslation = {
    title?: string;
    summary?: string;
    teaserLine?: string;
    sections?: { heading: string; body: string }[];
};

export const caseStudyTranslations: Record<
    string,
    Partial<Record<Exclude<Locale, 'en'>, CaseStudyTranslation>>
> = {
    cms: {
        de: {
            title: 'Klientenmanagement-System für die Soziale Arbeit',
            summary:
                'Dashboards für Fachkräfte und Koordinator:innen in der Sozialen Arbeit: Berichte, ' +
                'Dokumentation, Auslastung, Urlaub/Krankmeldung, Arbeitszeiten und ' +
                'Terminmanagement. Geteilter, RBAC-geschützter Dateispeicher pro Klient:in, ' +
                'Benachrichtigungs- und Einladungssystem für Termine.',
            sections: [
                {
                    heading: 'Situation',
                    body:
                        'In der Sozialpädagogischen Familienhilfe (SPFH) arbeiten Fachkräfte direkt mit ' +
                        'Familien in oft komplexen Lebenslagen. Vor diesem CMS war die Dokumentation von ' +
                        'Terminen, Berichten und Hilfeplänen stark fragmentiert. Arbeitszeiten, Termine ' +
                        'und Fahrtzeiten wurden manuell erfasst, und der Abgleich geleisteter Stunden ' +
                        'gegen das bewilligte Wochenkontingent jeder Familie beruhte auf fehleranfälligen ' +
                        'Excel-Listen. Admins fehlte eine Echtzeit-Übersicht über die tatsächliche ' +
                        'Team-Auslastung, Urlaubsüberschneidungen oder wer gerade im Dienst ist. Sensible, ' +
                        'fallbezogene Dokumente wurden teils lokal oder über unsichere Kanäle geteilt, und ' +
                        'es gab keine strikte, systemseitige Trennung von administrativen Rechten und den ' +
                        'Schreibrechten der Fachkräfte auf Fallakten.',
                },
                {
                    heading: 'Aufgabe',
                    body:
                        'Ziel war eine DSGVO-konforme, performante und intuitive Full-Stack-Plattform, die ' +
                        'administrative Lasten minimiert und Datensicherheit garantiert. Funktional brauchte ' +
                        'es vollwertiges Klientenmanagement inklusive Tandem-Betreuung (zwei Fachkräfte ' +
                        'teilen sich einen Fall), lückenlose, manipulationssichere Zeiterfassung mit ' +
                        'Überstundenberechnung sowie die automatisierte Kontingentauslastung pro Familie ' +
                        'inklusive gerechter Verteilung von Ausfallzeiten. Technisch waren die harten Nüsse ' +
                        'eine sichere Authentifizierung für sensible Fallakten, ein skalierbares ' +
                        'File-Handling ohne Server-Overhead bei großen Dokumenten und durchgängige ' +
                        'Typsicherheit, sodass API-Anfragen zur Laufzeit exakt den Backend-Typen entsprechen ' +
                        'und diese Typen 1:1 im React-Frontend gespiegelt werden.',
                },
                {
                    heading: 'Umsetzung',
                    body:
                        'Die Authentifizierung nutzt stateful JWTs: kurzlebige Access Tokens (15 Min, im ' +
                        'Memory des Frontends) und 7 Tage gültige Refresh Tokens als httpOnly-Cookie, wobei ' +
                        'in der MongoDB nur der SHA-256-Hash gespeichert wird. Eine Refresh-Token-Rotation ' +
                        'mit Reuse Detection wertet jede Wiederverwendung eines alten Tokens als Diebstahl ' +
                        'und widerruft sofort die gesamte Token-Familie. Express-Middlewares (protect, ' +
                        'adminOnly) steuern nicht nur den Routenzugriff, sondern auch Field-Level Write ' +
                        'Guards: eine Fachkraft darf die Kontaktdaten ihrer Familie ändern, nicht aber ' +
                        'Status, Stundenkontingent oder Zuweisung. Die MongoDB-Struktur ist referenziert ' +
                        '(User, Client, Appointment) mit Sub-Dokumenten für eng gekoppelte Daten wie die ' +
                        'RSVP-Zusagen bei CalendarEvents. Die Business-Logik läuft über Aggregationen: die ' +
                        'Auslastung ist progressPercent = round((totalMinutes / (weeklyHoursQuota × 60)) × ' +
                        '100); ausgefallene Termine werden mit pauschal 90 Minuten gutgeschrieben (gedeckelt ' +
                        'auf 2 pro Familie/Monat) und bei Tandem-Fällen fair zu je 45 Minuten mit einem ' +
                        'Overhead-Faktor von 1,3 aufgeteilt; Überstunden werden bei jedem Clock-out aus der ' +
                        'ISO-Wochensumme gegen das Wochenziel neu berechnet. Das React-19-/Tailwind-v4-' +
                        'Frontend gibt Fachkräften personalisierte KPI-Strips und Ringdiagramme, Admins ein ' +
                        'Live-Dashboard, wer eingestempelt ist, plus Team-Auslastungstabellen. Dokumente ' +
                        'werden via presigned PUT-URL direkt zu S3 hochgeladen, sodass die API die Datei nie ' +
                        'proxyt; die Metadaten werden erst nach bestätigtem Upload persistiert. Eine einzige ' +
                        'WeekView steuert Eigen- und Teamansicht über einen colorMode-Prop, und alle ' +
                        'Frontend-Typen spiegeln die Zod-Shapes des Backends, um inkonsistente Payloads ' +
                        'auszuschließen.',
                },
                {
                    heading: 'Ergebnis',
                    body:
                        'Das automatisierte Zusammenrechnen von Terminen und die integrierte Zeiterfassung ' +
                        'ersparen pro Fachkraft mehrere Stunden manuellen Übertragungs- und Kontrollaufwand ' +
                        'pro Woche. Admins sehen Engpässe und Kontingentüberschreitungen sofort anhand ' +
                        'visueller Indikatoren – sich füllende Stundenringe statt überlaufender Balken – und ' +
                        'Urlaubsanträge werden mit einer Live-Vorschau der beanspruchten Arbeitstage ' +
                        'validiert, was Fehlplanungen minimiert. Die Kombination aus Zod-Laufzeitvalidierung, ' +
                        'gehashter Token-Ablage, restriktivem S3-Zugriff (Download-Links verfallen nach einer ' +
                        'Stunde) und einem lückenlosen Audit Trail bei nachträglichen Zeiterfassungs-Edits ' +
                        'garantiert hohe Datensicherheit und Revisionssicherheit für den Träger.',
                },
                {
                    heading: 'Fazit & Lessons Learned',
                    body:
                        'Das native Node-Ökosystem hat überzeugt: native package.json#imports für ' +
                        'Pfad-Aliase und Node-22-Features (--watch, --env-file) haben die Developer ' +
                        'Experience verbessert und Abhängigkeiten reduziert. Ein schlanker eigener ' +
                        'fetch-Wrapper, der bei einem 401 transparent das Token erneuert und den Request ' +
                        'wiederholt, erwies sich als wartbarer als Axios und hielt die Bundle-Size klein. ' +
                        'Für stark steigende Fallzahlen wäre der nächste Schritt, die aktuell ' +
                        'zeitgesteuerten MongoDB-Aggregationen hin zu einer Event-Driven-Architektur (z. B. ' +
                        'via Change Streams) zu bewegen, um Überstunden- und Auslastungsmetriken asynchron ' +
                        'im Hintergrund zu berechnen.',
                },
            ],
        },
        es: {
            title: 'Sistema de gestión de clientes para trabajo social',
            summary:
                'Paneles para especialistas y coordinadores del ámbito del trabajo social: informes, ' +
                'documentación, carga de trabajo, vacaciones/bajas por enfermedad, horarios y ' +
                'gestión de citas. Almacenamiento de archivos compartido y protegido por RBAC por ' +
                'cliente, con sistema de notificaciones e invitaciones para las citas.',
            sections: [
                {
                    heading: 'Situación',
                    body:
                        'En la ayuda socioeducativa a familias (SPFH), los especialistas trabajan ' +
                        'directamente con familias en situaciones vitales a menudo complejas. Antes de este ' +
                        'CMS, documentar citas, informes y planes de ayuda estaba muy fragmentado. Los ' +
                        'horarios, las citas y los tiempos de desplazamiento se registraban a mano, y ' +
                        'cuadrar las horas realizadas contra el cupo semanal aprobado de cada familia ' +
                        'dependía de hojas de cálculo propensas a errores. Los administradores no tenían una ' +
                        'visión en tiempo real de la carga real del equipo, de los solapamientos de ' +
                        'vacaciones ni de quién estaba de servicio. Documentos sensibles de cada caso se ' +
                        'compartían a veces localmente o por canales inseguros, y no existía una separación ' +
                        'estricta a nivel de sistema entre los permisos administrativos y el acceso de ' +
                        'escritura de los especialistas a los expedientes.',
                },
                {
                    heading: 'Tarea',
                    body:
                        'El objetivo era una plataforma full-stack conforme al RGPD, eficiente e intuitiva ' +
                        'que minimizara la carga administrativa y garantizara la seguridad de los datos. A ' +
                        'nivel funcional necesitaba una gestión completa de clientes con atención en tándem ' +
                        '(dos especialistas comparten un caso), un registro de jornada íntegro y a prueba de ' +
                        'manipulaciones con cálculo de horas extra, y el cálculo automático del uso del cupo ' +
                        'por familia con un reparto justo del tiempo cancelado. A nivel técnico, lo difícil ' +
                        'era una autenticación segura para expedientes sensibles, una gestión de archivos ' +
                        'escalable sin sobrecarga del servidor con documentos grandes, y seguridad de tipos ' +
                        'de extremo a extremo, de modo que las peticiones a la API coincidan en tiempo de ' +
                        'ejecución con los tipos del backend y estos se reflejen uno a uno en el frontend de ' +
                        'React.',
                },
                {
                    heading: 'Acción',
                    body:
                        'La autenticación usa JWT con estado: tokens de acceso de vida corta (15 min, en ' +
                        'memoria del frontend) y tokens de refresco válidos 7 días como cookie httpOnly, ' +
                        'guardando en MongoDB solo el hash SHA-256. Una rotación de tokens de refresco con ' +
                        'detección de reutilización interpreta cualquier reuso de un token antiguo como robo ' +
                        'y revoca de inmediato toda la familia de tokens. Los middlewares de Express ' +
                        '(protect, adminOnly) controlan no solo el acceso a rutas, sino también guardas de ' +
                        'escritura a nivel de campo: un especialista puede editar los datos de contacto de ' +
                        'su familia, pero no su estado, su cupo de horas ni su asignación. La estructura en ' +
                        'MongoDB es referenciada (User, Client, Appointment) con subdocumentos para datos ' +
                        'muy acoplados, como las confirmaciones RSVP de los CalendarEvents. La lógica de ' +
                        'negocio corre sobre agregaciones: el uso es progressPercent = round((totalMinutes / ' +
                        '(weeklyHoursQuota × 60)) × 100); las citas canceladas se acreditan con 90 minutos ' +
                        'fijos (con un tope de 2 por familia/mes) y en los casos en tándem se reparten de ' +
                        'forma justa a 45 minutos cada uno con un factor de sobrecarga de 1,3; las horas ' +
                        'extra se recalculan en cada fichaje de salida a partir del total de la semana ISO ' +
                        'frente al objetivo semanal. El frontend en React 19 / Tailwind v4 ofrece a los ' +
                        'especialistas tiras de KPI personalizadas y gráficos de anillo, y a los ' +
                        'administradores un panel en vivo de quién ha fichado, más tablas de carga del ' +
                        'equipo. Los documentos se suben directamente a S3 mediante una URL PUT prefirmada, ' +
                        'de modo que la API nunca hace de proxy del archivo; los metadatos se persisten solo ' +
                        'tras confirmar la subida. Una única WeekView controla la vista propia y la del ' +
                        'equipo mediante un prop colorMode, y todos los tipos del frontend reflejan los ' +
                        'esquemas Zod del backend para descartar payloads inconsistentes.',
                },
                {
                    heading: 'Resultado',
                    body:
                        'El cálculo automático de las citas junto con el registro de jornada integrado ' +
                        'elimina varias horas semanales de transcripción y comprobación manual por ' +
                        'especialista. Los administradores ven cuellos de botella y excesos de cupo al ' +
                        'instante mediante indicadores visuales —anillos de horas que se llenan en lugar de ' +
                        'barras que se desbordan— y las solicitudes de vacaciones se validan con una vista ' +
                        'previa en vivo de los días laborables consumidos, reduciendo los errores de ' +
                        'planificación. La combinación de validación en tiempo de ejecución con Zod, ' +
                        'almacenamiento de tokens con hash, acceso restringido a S3 (los enlaces de descarga ' +
                        'caducan tras una hora) y un registro de auditoría completo en las ediciones ' +
                        'retroactivas de fichajes garantiza una alta seguridad de datos y trazabilidad para ' +
                        'la entidad.',
                },
                {
                    heading: 'Conclusiones clave',
                    body:
                        'El ecosistema nativo de Node convenció: los package.json#imports nativos para los ' +
                        'alias de rutas y las funciones de Node 22 (--watch, --env-file) mejoraron la ' +
                        'experiencia de desarrollo y redujeron dependencias. Un pequeño fetch wrapper propio ' +
                        'que ante un 401 refresca el token de forma transparente y reintenta la petición ' +
                        'resultó más mantenible que Axios y mantuvo el bundle pequeño. Para cargas de casos ' +
                        'mucho mayores, el siguiente paso sería llevar las actuales agregaciones de MongoDB ' +
                        'basadas en tiempo hacia una arquitectura orientada a eventos (por ejemplo, con ' +
                        'Change Streams) para calcular las métricas de horas extra y de carga de forma ' +
                        'asíncrona en segundo plano.',
                },
            ],
        },
    },
    lightme: {
        de: {
            title: 'lightMe – Ganzheitliche Health-App',
            summary:
                'Ernährungs-, Stimmungs- und Bewegungs-Tracking mit API-Kaskade (FatSecret, USDA, OpenFoodFacts), ' +
                'Barcode-Scanner, vollständiger Authentifizierung und Stripe-Abonnements. ' +
                'Admin-Dashboard mit Daten-Insights.',
            sections: [
                {
                    heading: 'Situation',
                    body:
                        'Der Markt für Fitness- und Ernährungs-Apps ist stark fragmentiert – Nutzer:innen ' +
                        'jonglieren getrennt mit Kalorienzählern, Aktivitätstrackern, Schlaftagebüchern und ' +
                        'kostenpflichtigen Coaching-Programmen. Für das 12-Wochen-Programm von LightMe ' +
                        'stachen drei Kernprobleme heraus. Die Ernährungsdaten waren fragmentiert und voller ' +
                        'Lücken: keine einzelne API deckt alle Nahrungsmittel, Barcodes und Eigenkreationen ' +
                        'zuverlässig ab, sodass Suchanfragen fehlschlugen oder unvollständige Makronährwerte ' +
                        'lieferten. Admins und Coaches hatten keine Möglichkeit, den Fortschritt der ' +
                        'Nutzer:innen (z. B. prozentualer Gewichtsverlust, Einhaltung der Vorgaben) ' +
                        'kohortenbasiert auszuwerten. Und die Zahlungsströme über die Stufen Free, Trial, ' +
                        'Basic und Premium verlangten ein manipulationssicheres System, das Testphasen ' +
                        'kontrolliert und Zahlungsabbrüche ohne Datenverlust verarbeitet.',
                },
                {
                    heading: 'Aufgabe',
                    body:
                        'Ziel des MVP (Deadline: 16. Mai 2026) war eine nahtlos integrierte, extrem ' +
                        'performante Full-Stack-Web-App. Funktional brauchte es ein interaktives ' +
                        'Ernährungstagebuch mit Live-Nährwertskalierung und Barcode-Lookup per Kamera, ein ' +
                        'visuelles Dashboard für Gewicht, Maße, Schlaf und Aktivität über frei wählbare ' +
                        'Zeiträume und einen 14-tägigen, kartenlosen Premium-Testzugang, der pro Nutzer:in ' +
                        'strikt einmalig ist. Die technischen Herausforderungen: In Express 5 ist req.query ' +
                        'eine schreibgeschützte Getter-Eigenschaft, sodass Typ-Konvertierungen aus ' +
                        'Validierungsbibliotheken standardmäßig verloren gehen und Datenbank-Aggregationen ' +
                        'zum Absturz bringen; Stripe-Webhooks mussten gegen Race-Conditions und mehrfach ' +
                        'gefeuerte Zustellungen gehärtet werden; und das mächtige Admin-Dashboard durfte das ' +
                        'initiale Laden der regulären App nicht verlangsamen.',
                },
                {
                    heading: 'Umsetzung',
                    body:
                        'Das Frontend hält das Access Token ausschließlich im flüchtigen Arbeitsspeicher; ' +
                        'läuft es ab (15 Min), fängt ein Axios-Interceptor den 401-Fehler ab, stößt im ' +
                        'Hintergrund über das httpOnly-Cookie (/auth/refresh) einen Silent Refresh an und ' +
                        'wiederholt die ursprüngliche Anfrage unbemerkt. Ändert ein:e Nutzer:in das ' +
                        'Passwort, wird das gesamte refreshTokens[]-Array in der MongoDB geleert und alle ' +
                        'anderen Sessions werden plattformweit sofort ungültig. Die Lebensmittelsuche läuft ' +
                        'über eine kaskadierende Fassade in nutritionService.ts – OpenFoodFacts → FatSecret ' +
                        '(OAuth 1.0) → USDA FDC → eigene Custom Ingredients – bis Treffer erzielt werden. Der ' +
                        'Stripe-Webhook ist strikt und Ack-First: Signaturprüfung über den Raw-Body, ' +
                        'Idempotenz-Marker (eindeutiger eventId-Index; ein Duplicate-Key-Fehler bricht sofort ' +
                        'mit 200 OK ab), innerhalb von ~100 ms received:true zurücksenden, um Retries zu ' +
                        'vermeiden, und erst danach das Event asynchron verarbeiten – bei Fehlern wird der ' +
                        'Marker gelöscht, damit der Stripe-Retry greift. Im Frontend wird das gesamte ' +
                        'Admin-Dashboard per React.lazy nachgeladen, sodass reguläre Nutzer:innen es nie ' +
                        'herunterladen, monolithische Seiten wurden in fokussierte Hooks und Panels ' +
                        'aufgeteilt (die Food-Diary-Seite schrumpfte von 991 auf 278 Zeilen), und die ' +
                        'Nährwertskalierung (scaleFood) ist zentralisiert, sodass Scanner, Favoriten und ' +
                        'Suche dieselbe Logik nutzen.',
                },
                {
                    heading: 'Ergebnis',
                    body:
                        'Der kaskadierende API-Ansatz und ein Snapshot-Pattern bei Rezepten (Nährwerte ' +
                        'werden beim Hinzufügen zum Rezept eingefroren) halten das Ernährungstagebuch ' +
                        'konsistent, selbst wenn das zugrundeliegende Lebensmittel später editiert oder ' +
                        'gelöscht wird. Der kartenlose Testzugang senkt die Einstiegshürde massiv – keine ' +
                        'Zahlungsdaten für 14 Tage Premium – während ein persistentes hasUsedTrial-Flag am ' +
                        'User-Model die mehrfache Ausnutzung blockiert. Das Admin-Panel berechnet ' +
                        'demografische und fortschrittsbasierte Kennzahlen (z. B. avgWeightLossPct, ' +
                        'Kohorten-Ernährungsdurchschnitte) und ermöglicht dem Betreiber datengetriebene ' +
                        'Anpassungen des 12-Wochen-Programms.',
                },
                {
                    heading: 'Fazit & Lessons Learned',
                    body:
                        'Ein paar Express-/Mongo-Fallstricke prägten die Umsetzung. Da req.query in Express ' +
                        '5 ein Getter ist, schlagen delete und Object.assign still fehl und geänderte ' +
                        'Zod-Werte kamen nie in den Controllern an – gelöst, indem eine validateQuery-' +
                        'Middleware das gesamte query-Objekt via Object.defineProperty hart neu definiert. ' +
                        'Mongoose castet String-IDs bei normalen Abfragen automatisch zu ObjectIds, in ' +
                        'Aggregations-$match jedoch nicht, sodass Pipelines leere Arrays lieferten, bis IDs ' +
                        'explizit mit new mongoose.Types.ObjectId(userId) gecastet wurden. Fehlende optionale ' +
                        'Werte (Schritte, Distanz) ließen ganze Wochensummen zu null mutieren, bis $ifNull ' +
                        'konsequent eingesetzt wurde. Und Express matchte /recipes/:id vor /recipes/range und ' +
                        'interpretierte „range“ als ID – behoben, indem statische Routen stets vor ' +
                        'dynamischen registriert werden.',
                },
            ],
        },
        es: {
            title: 'lightMe – App de salud integral',
            summary:
                'Seguimiento de nutrición, estado de ánimo y actividad con cascada de APIs (FatSecret, USDA, OpenFoodFacts), ' +
                'escáner de códigos de barras, autenticación completa y suscripciones con Stripe. ' +
                'Panel de administración con análisis de datos.',
            sections: [
                {
                    heading: 'Situación',
                    body:
                        'El mercado de apps de fitness y nutrición está muy fragmentado: los usuarios hacen ' +
                        'malabares por separado con contadores de calorías, rastreadores de actividad, ' +
                        'diarios de sueño y programas de coaching de pago. Para el programa de 12 semanas de ' +
                        'LightMe destacaban tres problemas centrales. Los datos nutricionales estaban ' +
                        'fragmentados y llenos de lagunas: ninguna API cubre de forma fiable todos los ' +
                        'alimentos, códigos de barras y creaciones propias, así que las búsquedas fallaban o ' +
                        'devolvían macros incompletos. Administradores y coaches no tenían manera de evaluar ' +
                        'el progreso de los usuarios (p. ej. porcentaje de pérdida de peso, cumplimiento) por ' +
                        'cohortes. Y los flujos de pago entre los niveles Free, Trial, Basic y Premium ' +
                        'exigían un sistema a prueba de manipulaciones que controlara las pruebas y procesara ' +
                        'los pagos cancelados sin pérdida de datos.',
                },
                {
                    heading: 'Tarea',
                    body:
                        'El objetivo del MVP (fecha límite: 16 de mayo de 2026) era una app web full-stack ' +
                        'integrada sin fisuras y de altísimo rendimiento. A nivel funcional necesitaba un ' +
                        'diario de comidas interactivo con escalado de nutrientes en vivo y búsqueda por ' +
                        'código de barras con la cámara, un panel visual de peso, medidas, sueño y actividad ' +
                        'en periodos libremente elegibles, y un acceso de prueba Premium de 14 días sin ' +
                        'tarjeta, estrictamente único por usuario. Los retos técnicos: en Express 5, ' +
                        'req.query es un getter de solo lectura, de modo que las conversiones de tipo de las ' +
                        'librerías de validación se pierden por defecto y hacen caer las agregaciones de base ' +
                        'de datos; los webhooks de Stripe había que endurecerlos frente a condiciones de ' +
                        'carrera y entregas duplicadas; y el potente panel de administración no podía ' +
                        'ralentizar la carga inicial de la app normal.',
                },
                {
                    heading: 'Acción',
                    body:
                        'El frontend guarda el token de acceso solo en memoria volátil; cuando expira (15 ' +
                        'min), un interceptor de Axios captura el error 401, hace en segundo plano un ' +
                        'refresco silencioso a través de la cookie httpOnly (/auth/refresh) y reintenta la ' +
                        'petición original sin que el usuario lo note. Al cambiar la contraseña se vacía todo ' +
                        'el array refreshTokens[] en MongoDB, invalidando al instante cualquier otra sesión ' +
                        'en toda la plataforma. La búsqueda de alimentos pasa por una fachada en cascada en ' +
                        'nutritionService.ts —OpenFoodFacts → FatSecret (OAuth 1.0) → USDA FDC → ingredientes ' +
                        'propios— hasta obtener resultados. El webhook de Stripe es estricto y ack-first: ' +
                        'verificar la firma sobre el raw body, escribir un marcador de idempotencia (un ' +
                        'índice único eventId; un error de clave duplicada corta de inmediato con 200 OK), ' +
                        'devolver received:true en ~100 ms para evitar reintentos y solo entonces procesar el ' +
                        'evento de forma asíncrona, borrando el marcador ante un fallo para que el reintento ' +
                        'de Stripe funcione. En el frontend, todo el panel de administración se carga con ' +
                        'React.lazy para que los usuarios normales nunca lo descarguen, las páginas ' +
                        'monolíticas se dividieron en hooks y paneles enfocados (la página del diario de ' +
                        'comidas pasó de 991 a 278 líneas) y el escalado de nutrientes (scaleFood) está ' +
                        'centralizado para que escáner, favoritos y búsqueda usen la misma lógica.',
                },
                {
                    heading: 'Resultado',
                    body:
                        'El enfoque de API en cascada y un patrón de snapshot en las recetas (los valores ' +
                        'nutricionales se congelan al añadir un alimento a la receta) mantienen el diario de ' +
                        'comidas consistente, incluso si el alimento subyacente se edita o elimina después. ' +
                        'La prueba sin tarjeta reduce enormemente la barrera de entrada —sin datos de pago ' +
                        'para 14 días de Premium— mientras que un flag persistente hasUsedTrial en el modelo ' +
                        'de usuario bloquea el abuso repetido. El panel de administración calcula métricas ' +
                        'demográficas y basadas en progreso (p. ej. avgWeightLossPct, medias de nutrición por ' +
                        'cohorte), lo que permite al operador ajustar el programa de 12 semanas a partir de ' +
                        'datos reales.',
                },
                {
                    heading: 'Conclusiones clave',
                    body:
                        'Varios escollos de Express/Mongo marcaron el desarrollo. Como req.query es un getter ' +
                        'en Express 5, delete y Object.assign fallan en silencio y los valores de Zod ' +
                        'convertidos nunca llegaban a los controladores —resuelto redefiniendo por completo el ' +
                        'objeto query con Object.defineProperty en un middleware validateQuery. Mongoose ' +
                        'convierte automáticamente los IDs de string a ObjectIds en las consultas normales, ' +
                        'pero no dentro del $match de una agregación, así que las pipelines devolvían arrays ' +
                        'vacíos hasta castear los IDs explícitamente con new mongoose.Types.ObjectId(userId). ' +
                        'Los valores opcionales ausentes (pasos, distancia) hacían que sumas semanales ' +
                        'enteras mutaran a null hasta aplicar $ifNull de forma consistente. Y Express casaba ' +
                        '/recipes/:id antes que /recipes/range, leyendo «range» como un id —corregido ' +
                        'registrando siempre las rutas estáticas antes que las dinámicas.',
                },
            ],
        },
    },
    redukt: {
        de: {
            teaserLine:
                'Aus Koch-Reels werden Rezepte, die du wirklich nachkochen kannst.',
            title: 'Redukt – Rezepte aus Reels und Websites',
            summary:
                'Füge den Link zu einem Koch-Reel oder einer Rezept-Website ein und erhalte ein ' +
                'sauberes, editierbares Rezept, das dir gehört. Plane es in deine Woche ein, ' +
                'schick es auf eine nach Supermarktregalen sortierte Einkaufsliste und koche es ' +
                'Schritt für Schritt. Gemini parst hinter Zod-Validierung, gespeichert wird erst ' +
                'nach deiner Bestätigung, und ein Chat-Assistent kann per MCP in deiner ' +
                'Bibliothek arbeiten.',
            sections: [
                {
                    heading: 'Situation',
                    body:
                        'Rezept-Inhalte leben in Social-Media-Reels, doch das eigentliche Rezept steckt ' +
                        'in einer Caption, die man scrollen, per Screenshot festhalten und von Hand ' +
                        'abtippen muss. Und ein gespeichertes Rezept ist erst der Anfang: Wochenplanung, ' +
                        'Einkauf und Kochen passieren danach in anderen Apps oder auf Papier. Das Ziel ' +
                        'war: eine URL rein, ein strukturiertes Rezept raus, abgelegt in der eigenen ' +
                        'Bibliothek und nutzbar bis an den Herd.',
                },
                {
                    heading: 'Aufgabe',
                    body:
                        'Eine Full-Stack-App bauen, die aus einem Instagram-, TikTok-, Facebook- oder ' +
                        'YouTube-Link oder einer beliebigen Rezept-Website ein sauberes, editierbares, ' +
                        'persistiertes Rezept erzeugt, mit Nutzerkonten, Bildern und optionalem ' +
                        'Community-Sharing. Die zentrale Design-Vorgabe: Die Extraktion darf nicht ' +
                        'persistieren. Das Parsen liefert einen flüchtigen Entwurf, der erst nach der ' +
                        'Bearbeitung gespeichert wird, sodass sich die Datenbank nie mit geratenen ' +
                        'KI-Angaben füllt. Aus dem Rezept-Scraper Reciply wurde so ein Küchenwerkzeug mit ' +
                        'Planer, Einkaufsliste und Kochmodus, das heute Redukt heißt.',
                },
                {
                    heading: 'Umsetzung',
                    body:
                        'Die Pipeline ist URL → Scraper → KI-Parser → editierbare Vorschau → Speichern. ' +
                        'Der Scraper kennt zwei Wege: Video-Plattformen laufen über yt-dlp (--dump-json, ' +
                        'ohne Browser), jede andere Seite wird über ihr schema.org-Recipe-JSON-LD ' +
                        'gelesen, mit einem SSRF-Schutz, der private und Loopback-Hosts ablehnt. ' +
                        'Whisper-Transkription und Headless-Browser-Fallbacks sind dokumentiert, aber ' +
                        'bewusst nicht gebaut. Der Text geht mit einem responseSchema an Gemini, jedes ' +
                        'Ergebnis wird Zod-validiert, bevor es den Client erreicht, und ein Tageslimit ' +
                        'begrenzt die Extraktionen über alle Nutzer:innen. Rezepte lassen sich auch von ' +
                        'Hand anlegen und in private Listen sortieren. Der Planer bietet Wochen- und ' +
                        'Monatsansicht mit Portionen pro Eintrag; die Einkaufsliste skaliert Mengen, ' +
                        'fasst sie zusammen und gruppiert sie über eine mehrsprachige Stichwort-Heuristik ' +
                        'nach Supermarktregal. Der Kochmodus zeigt einen Schritt nach dem anderen mit ' +
                        'genau den Zutaten, die er braucht, lässt sich wischen und hält den Bildschirm ' +
                        'über die Wake Lock API an. Die Auth ist JWT mit kurzlebigen Access Tokens (15 ' +
                        'Min) plus rotierenden Refresh Tokens (7 Tage, als SHA-256-Hash gespeichert, als ' +
                        'httpOnly-Cookie ausgeliefert) mit Reuse Detection, bcrypt (Cost 12) und ' +
                        'Ownership-Scoping bei jedem Lesen, Schreiben und Löschen. Im Community-Feed ' +
                        'kopieren Nutzer:innen Rezepte als eigenständige Snapshots und bewerten sie nach ' +
                        'Geschmack, Schwierigkeit und Nährwert. Die Rezept-Identität ist die sourceUrl: ' +
                        'Duplikate liefern ein 409, abgesichert durch Unique-Indizes, damit auch ' +
                        'gleichzeitige Anfragen nicht durchrutschen. Ein MCP-Endpunkt mit persönlichem, ' +
                        'widerrufbarem Token lässt Claude oder einen anderen Assistenten Rezepte ' +
                        'auflisten, lesen, anlegen und ändern, beschränkt auf ein Konto. Ein einziges ' +
                        'Docker-Image liefert API und Client von einem Origin; GitHub Actions baut es bei ' +
                        'jedem Push und zusätzlich wöchentlich neu, weil yt-dlp schnell veraltet.',
                },
                {
                    heading: 'Ergebnis',
                    body:
                        'Redukt läuft durchgängig, vom Link über die editierbare Vorschau bis zu Plan, ' +
                        'Einkaufsliste und Kochmodus, als installierbare Mobile-First-PWA. Unter Android ' +
                        'erscheint sie im Teilen-Menü, sodass ein Reel direkt hineingeteilt werden kann. ' +
                        'Eine selbst gehostete Instanz ist standardmäßig privat: Registrierungen sind ' +
                        'geschlossen, Extraktion und Community-Feed liegen hinter dem Login. Tests auf ' +
                        'dem eingebauten Test-Runner von Node decken das Rezept-Schema, den Scraper, das ' +
                        'Zusammenfassen von Mengen und die API ab, einschließlich Ownership, Bewertungen ' +
                        'und MCP-Tools. Die Extraktion bleibt bewusst auf Captions und strukturierte ' +
                        'Seitendaten begrenzt: Ein Reel, das sein Rezept nirgends ausschreibt, muss ' +
                        'weiterhin von Hand eingetragen werden.',
                },
                {
                    heading: 'Fazit & Lessons Learned',
                    body:
                        'Extract und Save getrennt zu halten war die entscheidende ' +
                        'Architekturentscheidung: Die Datenbank enthält nur von Menschen bestätigte ' +
                        'Rezepte. Die Whisper- und Headless-Fallbacks aufzuschreiben statt zu bauen hielt ' +
                        'die erste Version auslieferbar, und JSON-LD erschloss später Rezept-Websites ' +
                        'ganz ohne Browser. Der Duplikatschutz bestand anfangs nur aus Prüfungen in der ' +
                        'App; sobald gleichzeitige Anfragen zählten, mussten Unique-Indizes ihn ' +
                        'absichern. Das async Forwarding von Express 5 hat rund 16 überflüssige ' +
                        'try/catch-Blöcke entfernt. Der naheliegende nächste Schritt ist der Tausch der ' +
                        'In-Memory-Caches gegen Redis, bereits an der Aufrufstelle markiert.',
                },
            ],
        },
        es: {
            teaserLine:
                'Convierte reels de cocina en recetas que de verdad puedes cocinar.',
            title: 'Redukt – Recetas a partir de reels y webs',
            summary:
                'Pega el enlace de un reel de cocina o de una web de recetas y recibe una receta ' +
                'limpia y editable que te pertenece. Planifícala en tu semana, envíala a una ' +
                'lista de la compra ordenada por pasillos y cocínala paso a paso. Gemini la ' +
                'interpreta con validación de Zod, no se guarda nada hasta que confirmas, y un ' +
                'asistente de chat puede trabajar en tu biblioteca mediante MCP.',
            sections: [
                {
                    heading: 'Situación',
                    body:
                        'El contenido de recetas vive en reels de redes sociales, pero la receta en sí ' +
                        'queda atrapada en una descripción que hay que desplazar, capturar y volver a ' +
                        'teclear a mano. Y una receta guardada es solo el principio: planificar la ' +
                        'semana, comprar y cocinar ocurre después en otras apps o en papel. El objetivo ' +
                        'era: una URL de entrada, una receta estructurada de salida, guardada en tu ' +
                        'propia biblioteca y utilizable hasta llegar a los fogones.',
                },
                {
                    heading: 'Tarea',
                    body:
                        'Construir una app full-stack que tome un enlace de Instagram, TikTok, Facebook o ' +
                        'YouTube, o cualquier web de recetas, y produzca una receta limpia, editable y ' +
                        'persistida, con cuentas de usuario, imágenes y compartición comunitaria ' +
                        'opcional. La restricción de diseño central: la extracción no debe persistir. El ' +
                        'análisis devuelve un borrador efímero que el usuario edita y solo entonces ' +
                        'guarda, de modo que la base de datos nunca se llena de conjeturas de la IA. Lo ' +
                        'que empezó como el extractor de recetas Reciply creció hasta ser una herramienta ' +
                        'de cocina con planificador, lista de la compra y modo cocina, y pasó a llamarse ' +
                        'Redukt.',
                },
                {
                    heading: 'Acción',
                    body:
                        'La pipeline es URL → scraper → parser de IA → vista previa editable → guardar. ' +
                        'El scraper tiene dos vías: las plataformas de vídeo pasan por yt-dlp ' +
                        '(--dump-json, sin navegador) y cualquier otra web se lee a través de su JSON-LD ' +
                        'Recipe de schema.org, con una protección SSRF que rechaza hosts privados y de ' +
                        'loopback. La transcripción con Whisper y los fallbacks con navegador headless ' +
                        'están documentados, pero deliberadamente sin construir. El texto va a Gemini con ' +
                        'un responseSchema, cada resultado se valida con Zod antes de llegar al cliente y ' +
                        'un tope diario limita las extracciones entre todos los usuarios. Las recetas ' +
                        'también se pueden introducir a mano y ordenar en listas privadas. El ' +
                        'planificador ofrece vista semanal y mensual con raciones por entrada; la lista ' +
                        'de la compra escala y combina cantidades y las agrupa por pasillo del ' +
                        'supermercado con una heurística multilingüe de palabras clave. El modo cocina ' +
                        'muestra un paso cada vez con solo los ingredientes que necesita, permite ' +
                        'deslizar y mantiene la pantalla encendida mediante la Wake Lock API. La ' +
                        'autenticación es JWT con tokens de acceso de vida corta (15 min) más tokens de ' +
                        'refresco rotatorios (7 días, guardados como hash SHA-256 y entregados como ' +
                        'cookie httpOnly) con detección de reutilización, bcrypt (coste 12) y control de ' +
                        'propiedad en cada lectura, escritura y borrado. En el feed comunitario los ' +
                        'usuarios copian recetas como snapshots independientes y las valoran por sabor, ' +
                        'dificultad y valor nutricional. La identidad de la receta es la sourceUrl: los ' +
                        'duplicados devuelven un 409, respaldado por índices únicos para que las ' +
                        'peticiones simultáneas no se cuelen. Un endpoint MCP con un token personal y ' +
                        'revocable permite a Claude u otro asistente listar, leer, crear y actualizar ' +
                        'recetas, limitado a un solo usuario. Una única imagen Docker sirve la API y el ' +
                        'cliente desde un mismo origen; GitHub Actions la construye en cada push y la ' +
                        'reconstruye cada semana, porque yt-dlp queda obsoleto rápidamente.',
                },
                {
                    heading: 'Resultado',
                    body:
                        'Redukt funciona de extremo a extremo, desde el enlace y la vista previa editable ' +
                        'hasta el plan, la lista de la compra y el modo cocina, como PWA instalable y ' +
                        'mobile-first. En Android aparece en el menú de compartir, así que un reel se ' +
                        'puede enviar directamente a la app. Una instancia autoalojada es privada por ' +
                        'defecto: los registros están cerrados, y la extracción y el feed comunitario ' +
                        'quedan detrás del inicio de sesión. Las pruebas con el test runner integrado de ' +
                        'Node cubren el esquema de recetas, el scraper, la combinación de cantidades y la ' +
                        'API, incluidas la propiedad, las valoraciones y las herramientas MCP. La ' +
                        'extracción se limita deliberadamente a descripciones y datos estructurados de la ' +
                        'página: un reel que nunca escribe su receta todavía hay que introducirlo a mano.',
                },
                {
                    heading: 'Conclusiones clave',
                    body:
                        'Mantener separados extract y save resultó ser la decisión de arquitectura clave: ' +
                        'la base de datos solo contiene recetas confirmadas por una persona. Dejar por ' +
                        'escrito los fallbacks de Whisper y headless en lugar de construirlos mantuvo la ' +
                        'primera versión lista para entregar, y JSON-LD abrió después las webs de recetas ' +
                        'sin necesidad de navegador. La protección contra duplicados empezó solo con ' +
                        'comprobaciones en la aplicación; cuando las peticiones simultáneas empezaron a ' +
                        'importar, hubo que respaldarla con índices únicos. El reenvío async de Express 5 ' +
                        'eliminó unos 16 bloques try/catch redundantes. El siguiente paso obvio es ' +
                        'cambiar las cachés en memoria por Redis, ya marcado en el punto de llamada.',
                },
            ],
        },
    },
    docket: {
        de: {
            teaserLine:
                'Gemeinsame Projektboards für kleine Teams und ihre KI-Agenten.',
            title: 'Docket – Gemeinsame Projektboards',
            summary:
                'Ein gemeinsames Projektboard für ein kleines Team: Aufgaben, Archiv, Dateien und Einladungen an einem Ort, den Menschen und Agenten (Cursor, Claude, ChatGPT) gleichermaßen lesen und schreiben. Die Mitgliedschaft bleibt die Grenze — ein Agent handelt als der angemeldete Nutzer und sieht nur dessen Projekte.',
            sections: [
                {
                    heading: 'Situation',
                    body: 'In einem kleinen Team verteilt sich die Arbeit an einem Projekt auf das Board, den Chat und die Sitzung eines Assistenten. Status, Zuständigkeit, Checklisten und Dateien leben an der einen Stelle, die nächste Anweisung an Cursor, Claude oder ChatGPT an einer anderen, und nichts davon weiß, wer überhaupt Mitglied des Projekts ist. Ein Agent, der eine Aufgabe anlegen soll, braucht dafür entweder eine zweite Quelle der Wahrheit oder einen Zugang, der weiter reicht als das Konto der Person, die ihn beauftragt. Es gab keine einzige Oberfläche, auf der ein Mensch und ein Agent dieselben Projekte lesen und schreiben, wobei der Agent auf die Projekte des angemeldeten Nutzers beschränkt bleibt.',
                },
                {
                    heading: 'Aufgabe',
                    body: 'Ziel war ein Board für ein kleines Team: Projekte mit den Status Offen, In Arbeit und Erledigt, ein Archiv, Priorität, Zuständige, Subtasks, Einladungslinks und Dateien. Die Nicht-Ziele bestimmten die Aufgabe fast so sehr wie die Ziele selbst: kein zweites Jira mit Sprints, Schätzungen und eigenen Workflows, und keine allgemeine Agenten-Plattform, die beliebige Werkzeuge anbindet. Technisch bestand die Aufgabe darin, eine Schreibstrecke zu entwerfen, die die Oberfläche und die Agent-Tools gemeinsam benutzen, die Mitgliedschaft in genau dieser Strecke prüft statt in jedem Aufrufer einzeln, und einen Agent-Login bereitzustellen, den Connectoren zu Ende bringen können. Connectoren erreichen weder localhost noch einen anderen Port als 443, sodass die Erreichbarkeit Teil der Aufgabe war und nicht ein nachgelagerter Deploy-Schritt.',
                },
                {
                    heading: 'Umsetzung',
                    body: 'Die Anwendung ist eine Next.js-16-App (App Router, React 19, TypeScript, Tailwind v4) mit Postgres über den Treiber postgres auf Supabase, ohne ORM, mit Zod an den Schreibgrenzen und Auth.js-Credentials, deren Passwörter mit bcrypt gehasht werden. Schreibzugriffe auf Aufgaben laufen über ein einziges Modul, task-writes: eine Transaktion prüft zuerst project_members und legt erst dann an oder ändert. Server Actions der Oberfläche und die sechs MCP-Tools (docket_list_projects, docket_list_tasks, docket_create_task, docket_create_subtask, docket_update_task, docket_update_subtask) rufen dasselbe Modul, sodass ein vom Agenten angelegter Task dieselben Regeln durchläuft wie einer aus dem Formular. Die Agent-Authentifizierung hat bewusst einen einzigen Prüfer. Ein Bearer-Key mit dem Präfix dkt_ wird als SHA-256-Hash gespeichert, dem Nutzer nur einmal angezeigt und auf zehn Schlüssel pro Konto begrenzt. Claude und ChatGPT kommen über OAuth mit Authorization Code und PKCE S256; als Client sind nur claude.ai und chatgpt.com zugelassen, der Authorization-Code wird beim Tausch gelöscht, und der Access-Token ist selbst eine Zeile in api_keys. Dadurch lernt der MCP-Handler keinen zweiten Auth-Pfad. Einladungslinks speichern nur den Hash des Tokens, mit Ablauf und Widerruf. Dateien liegen in einem privaten R2-Bucket; der Upload läuft über eine zeitlich begrenzte presigned PUT-URL, die Zeile bleibt pending, bis Größe und Typ des Objekts bestätigt sind, bei 50 MB und einer Allowlist der Dateitypen. Das Archiv ist ein Status und keine zweite Tabelle: das Board zeigt nur Offen, In Arbeit und Erledigt, die Summary-Route zählt archivierte Aufgaben weiter, damit erledigte Geschichte beim Verlassen des Boards nicht verschwindet. Eine optionale Gemini-Nacherzählung formuliert ausschließlich diese deterministische Summary um und läuft nur, wenn ein Schlüssel gesetzt ist. Login und Registrierung sind durch Rate-Limits geschützt. Ausgeliefert wird die App als Docker-Compose-Stack: GitHub Actions baut das Image bei jedem Push auf main, der Server holt es sich per Cron, sodass kein Self-Hosted-Runner Code aus einem öffentlichen Repository ausführt. Der App-Container bindet nur 127.0.0.1:3000; ein Tailscale-Sidecar stellt sie per Funnel auf Port 443 bereit, weil 443 auf dem Host bereits von einer anderen Anwendung belegt ist und Connectoren einen anderen Port nicht erreichen.',
                },
                {
                    heading: 'Ergebnis',
                    body: 'Die Anwendung ist für diesen Umfang funktionsfähig und im Betrieb: angemeldete Mitglieder sehen ihre Boards, durchsuchen Titel und Beschreibung der eigenen Projekte, laden Leute per Link ein, entfernen Mitglieder, wobei deren Zuweisungen gelöst werden und der letzte Owner stehen bleibt, legen Aufgaben mit Priorität, Fälligkeit und Checkliste an, schieben Erledigtes ins Archiv und hängen Dateien, in Ordnern sortiert, an ein Projekt oder eine Aufgabe. Ein Kalender zeigt Fälligkeiten über alle Boards, Benachrichtigungen in der App melden Einladungen und Zuweisungen, und ein Owner kann ein Projekt übergeben. Dieselbe Person kann einen Agenten unter ihrem Konto verbinden; der Agent listet und schreibt nur dort, wo sie Mitglied ist. Offen und bewusst nicht verborgen sind: automatisierte Tests hat nur das Rate-Limit; das Schema wird von Hand im Supabase-SQL-Editor angewandt und nicht vom Container; die App-Rolle umgeht Row Level Security, RLS ist dennoch an und ohne Policies für anon, damit ein geleakter Anon-Key die Tabellen einschließlich Passwort-Hashes und Einladungs-Tokens nicht liest; OAuth-Access-Tokens gelten sieben Tage; ein Gemini-Briefing schickt Aufgabentext an Google und läuft nur mit gesetztem GEMINI_API_KEY.',
                },
                {
                    heading: 'Fazit & Lessons Learned',
                    body: 'Ein gemeinsames Schreibmodul wog schwerer als eine zweite API. Oberfläche und Agent durchlaufen dieselbe Transaktion, dieselbe Mitgliedschaftsprüfung und dieselben Zod-Grenzen, sodass sich die beiden Zugänge nicht auseinanderentwickeln können. Den OAuth-Access-Token als Zeile in api_keys wiederzuverwenden hielt die MCP-Authentifizierung bei einer Funktion: der Handler prüft einen Hash und erhält eine User-Id, unabhängig davon, ob der Schlüssel von Hand erzeugt oder von Claude eingetauscht wurde. Die größte Lektion lag im Deploy. Funnel auf Port 443 war eine Produktvorgabe, kein Nachgedanke, weil ein Connector, der localhost oder einen belegten Host-Port nicht erreicht, das Feature faktisch nicht hat. Für den Schritt über den persönlichen Tailnet hinaus wären die nächsten Schritte eine Testsuite an genau den Stellen, an denen eine stille Regression teuer wäre — Mitgliedschaft und Token-Tausch —, eine Env-Prüfung beim Start, die fehlende R2- oder Gemini-Zugangsdaten meldet statt beim ersten Upload, und kürzere Access-Tokens als die heutigen sieben Tage.',
                },
            ],
        },
        es: {
            teaserLine:
                'Tableros de proyecto compartidos para equipos pequeños y sus agentes de IA.',
        },
    },
    zugute: {
        de: {
            teaserLine:
                'Prüfen, für welche Sozialleistungen sich ein Antrag lohnt.',
            title: 'Zugute – Sozialleistungen prüfen',
            summary:
                'Neun Sozialleistungen, ein kurzer Fragebogen: Zugute schätzt ein, ob sich ein ' +
                'Antrag lohnt, mit welchem Betrag ungefähr zu rechnen ist und wo er gestellt ' +
                'wird. Die Prüfung ist anonym und speichert nichts. Jede Regel ist aus dem Gesetz ' +
                'umgesetzt, und wo die Angaben nicht reichen, sagt die App das, statt zu raten.',
            sections: [
                {
                    heading: 'Situation',
                    body:
                        'Hilfen für Haushalte mit wenig Geld verteilen sich in Deutschland auf viele ' +
                        'Gesetze und Ämter: Wohngeld, Kinderzuschlag, Unterhaltsvorschuss, Elterngeld, ' +
                        'BAföG, Grundsicherung. Dazu beeinflussen sich die Leistungen gegenseitig. Die ' +
                        'eine schließt die andere aus, zählt dort als Einkommen oder geht ihr vor. Wer ' +
                        'wissen will, was ihm zusteht, braucht meist einen Termin in einer ' +
                        'Beratungsstelle oder Vorwissen, das Menschen unter finanziellem Druck selten ' +
                        'haben. In mehr als zehn Jahren Sozialer Arbeit habe ich erlebt, wie oft Geld ' +
                        'genau deshalb nicht beantragt wird.',
                },
                {
                    heading: 'Aufgabe',
                    body:
                        'Eine Webanwendung bauen, mit der Menschen selbst prüfen können, ob sich ein ' +
                        'Antrag lohnt und mit welcher Größenordnung sie rechnen können, für neun ' +
                        'Leistungen samt ihren Wechselwirkungen. Drei Vorgaben prägten den Entwurf. Ein ' +
                        'still falsch berechneter Betrag ist schlimmer als ein ehrliches „das können wir ' +
                        'nicht prüfen“. Die anonyme Prüfung darf nichts speichern, denn Einkommen, Miete ' +
                        'und Familienverhältnisse sind sensibel. Und weil sich Sätze und Freibeträge ' +
                        'jedes Jahr ändern, muss die App wissen, wann ihre eigenen Zahlen veraltet sind.',
                },
                {
                    heading: 'Umsetzung',
                    body:
                        'Zugute ist ein Monorepo mit npm workspaces: eine React-App, eine Express-5-API, ' +
                        'geteilte Zod-Schemata und ein framework-freies Paket mit der gesamten Fachlogik. ' +
                        'Dieses Paket darf weder Express noch Mongoose noch das Dateisystem importieren, ' +
                        'was eine ESLint-Regel erzwingt; jede Berechnung ist dadurch ohne Server und ' +
                        'Datenbank testbar. Jede Leistung ist ein reines Modul, das nur den Haushalt ' +
                        'kennt. Allein der Orchestrator kennt die Beziehungen: Ausschlüsse und ' +
                        'Anrechnungen stehen als deklarative Regeln, und ein eigener Schritt prüft, ob ' +
                        'Kinderzuschlag und Wohngeld zusammen die Grundsicherung vermeiden. Die ' +
                        'Rechenmodule entstanden testgetrieben, auf Basis recherchierter Spezifikationen ' +
                        'mit Fundstellen und Rechenbeispielen. Die Beträge liegen in versionierten Sets ' +
                        'mit Ablaufdatum; die CI schlägt fehl, sobald ein noch unbestätigter Wert seinen ' +
                        'Prüftermin erreicht. Die Mietenstufen für 10.712 Gemeinden liegen im Repository, ' +
                        'sodass sich ein Ergebnis allein aus Code und Eingaben reproduzieren lässt. ' +
                        'Örtliche Stellen fragt die API serverseitig im Verwaltungsverzeichnis PVOG ab, ' +
                        'damit dessen Betreiber keine IP-Adressen der Nutzer:innen sieht; kommen mehrere ' +
                        'Stellen gleich gut in Frage, zeigt sie keine, statt zu raten. Konten sind ' +
                        'freiwillig: Gespeicherte Haushalte sind mit AES-256-GCM verschlüsselt, ' +
                        'Passwörter mit Argon2id gehasht, Refresh Tokens rotieren mit Reuse Detection, ' +
                        'Speichern verlangt eine ausdrückliche Einwilligung, und inaktive Konten werden ' +
                        'nach einer Vorwarnung gelöscht. Die Oberfläche ist auf WCAG 2.1 AA ausgelegt, ' +
                        'die Kontrastpaare sind durch Tests abgesichert.',
                },
                {
                    heading: 'Ergebnis',
                    body:
                        'Alle neun Leistungen rechnen, einschließlich ihrer Wirkung aufeinander. Der ' +
                        'Report nennt den wahrscheinlichen Anspruch, den Monatsbetrag, die Gründe, die ' +
                        'nötigen Unterlagen, den Antragsweg und Folgeleistungen wie den Schulbedarf. Mehr ' +
                        'als 800 automatisierte Tests decken Regeln, API und Oberfläche ab. Die App läuft ' +
                        'in Docker auf meinem eigenen Server, ist aber noch nicht öffentlich. Vor dem ' +
                        'Start sind noch offen: die Rechtstexte, ein E-Mail-Anbieter für die Konten, eine ' +
                        'geprobte Wiederherstellung der Backups und der Abgleich der Elterngeld-Werte mit ' +
                        'dem amtlichen Rechner. Zugute liefert eine unverbindliche Einschätzung und keine ' +
                        'Rechtsberatung.',
                },
                {
                    heading: 'Fazit & Lessons Learned',
                    body:
                        'Schwierig waren nicht die einzelnen Formeln, sondern ihr Zusammenspiel. Alle ' +
                        'Module rein zu halten und die Beziehungen in einem Orchestrator zu bündeln ' +
                        'machte dieses Zusammenspiel sichtbar und testbar. „Nicht prüfbar“ ist ein ' +
                        'vollwertiges Ergebnis und kein Fehler; das macht die App vertrauenswürdiger, ' +
                        'nicht unvollständiger. Den Rechtsstand als versionierte Daten mit Ablaufdatum zu ' +
                        'behandeln macht aus einer vergessenen Jahresanpassung einen roten Build statt ' +
                        'einer falschen Auskunft. Und Datensparsamkeit wirkt am zuverlässigsten als ' +
                        'Architektur: Die anonyme Prüfung kann nichts preisgeben, wofür es gar keinen ' +
                        'Speicherweg gibt.',
                },
            ],
        },
        es: {
            teaserLine:
                'Comprueba qué ayudas sociales alemanas merece la pena solicitar.',
            title: 'Zugute – Comprobador de ayudas sociales',
            summary:
                'Nueve ayudas sociales alemanas y un breve cuestionario: Zugute estima si merece ' +
                'la pena presentar una solicitud, qué importe aproximado cabe esperar y dónde ' +
                'solicitarlo. La comprobación es anónima y no guarda nada. Cada regla se ha ' +
                'implementado a partir de la ley y, cuando los datos no bastan, la app lo dice en ' +
                'lugar de adivinar.',
            sections: [
                {
                    heading: 'Situación',
                    body:
                        'En Alemania, las ayudas para hogares con pocos ingresos están repartidas entre ' +
                        'muchas leyes y oficinas: ayuda a la vivienda, suplemento por hijos, anticipo de ' +
                        'pensión alimenticia, prestación parental, becas de estudio, renta básica. ' +
                        'Además, las ayudas se influyen entre sí: una puede excluir a otra, contar como ' +
                        'ingreso o tener prioridad. Saber a qué se tiene derecho suele exigir una cita en ' +
                        'un centro de asesoramiento o conocimientos previos que las personas con apuros ' +
                        'económicos rara vez tienen. En más de diez años de trabajo social vi con qué ' +
                        'frecuencia se deja de pedir dinero precisamente por eso.',
                },
                {
                    heading: 'Tarea',
                    body:
                        'Construir una aplicación web con la que cualquiera pueda comprobar por su cuenta ' +
                        'si merece la pena una solicitud y qué orden de magnitud esperar, para nueve ' +
                        'ayudas y sus interacciones. Tres condiciones marcaron el diseño. Un importe ' +
                        'erróneo sin aviso es peor que un honesto «esto no lo podemos comprobar». La ' +
                        'comprobación anónima no debe guardar nada, porque los ingresos, el alquiler y la ' +
                        'situación familiar son datos sensibles. Y como los importes y límites cambian ' +
                        'cada año, la app tiene que saber cuándo sus propias cifras han quedado ' +
                        'obsoletas.',
                },
                {
                    heading: 'Acción',
                    body:
                        'Zugute es un monorepo con npm workspaces: una app React, una API con Express 5, ' +
                        'esquemas Zod compartidos y un paquete sin framework que contiene todas las ' +
                        'reglas de las ayudas. Ese paquete no puede importar Express, Mongoose ni el ' +
                        'sistema de archivos, algo que impone una regla de ESLint, de modo que cada ' +
                        'cálculo se puede probar sin servidor ni base de datos. Cada ayuda es un módulo ' +
                        'puro que solo conoce el hogar. Un único orquestador conoce las relaciones: las ' +
                        'exclusiones y los cómputos de ingresos son reglas declarativas, y un paso aparte ' +
                        'comprueba si el suplemento por hijos y la ayuda a la vivienda evitan juntos la ' +
                        'necesidad de la renta básica. Los módulos de cálculo se escribieron empezando ' +
                        'por las pruebas, a partir de especificaciones investigadas con referencias ' +
                        'legales y ejemplos resueltos. Los importes están en conjuntos versionados con ' +
                        'fecha de caducidad; la CI falla cuando un valor aún sin confirmar llega a su ' +
                        'fecha de revisión. Los niveles de alquiler de 10.712 municipios se incluyen en ' +
                        'el repositorio, así que un resultado se puede reproducir solo con el código y ' +
                        'los datos introducidos. Para las oficinas locales, la API consulta desde el ' +
                        'servidor el directorio administrativo PVOG, de modo que su operador nunca ve las ' +
                        'direcciones IP de los usuarios; si varias oficinas son igual de plausibles, no ' +
                        'muestra ninguna en lugar de adivinar. Las cuentas son opcionales: los hogares ' +
                        'guardados se cifran con AES-256-GCM, las contraseñas usan Argon2id, los tokens ' +
                        'de refresco rotan con detección de reutilización, guardar exige un ' +
                        'consentimiento expreso y las cuentas inactivas se eliminan tras un aviso. La ' +
                        'interfaz está orientada a WCAG 2.1 AA, con los pares de contraste cubiertos por ' +
                        'pruebas.',
                },
                {
                    heading: 'Resultado',
                    body:
                        'Las nueve ayudas se calculan, incluido el efecto de unas sobre otras. El informe ' +
                        'muestra el derecho probable, el importe mensual, los motivos, los documentos ' +
                        'necesarios, la vía de solicitud y ayudas derivadas como el material escolar. Más ' +
                        'de 800 pruebas automatizadas cubren las reglas, la API y la interfaz. La app ' +
                        'funciona en Docker en mi propio servidor, pero todavía no es pública. Antes del ' +
                        'lanzamiento quedan pendientes los textos legales, un proveedor de correo para ' +
                        'las cuentas, un ensayo de restauración de las copias de seguridad y el contraste ' +
                        'de los importes de la prestación parental con la calculadora oficial. Zugute ' +
                        'ofrece una estimación no vinculante, no asesoramiento jurídico.',
                },
                {
                    heading: 'Conclusiones clave',
                    body:
                        'Lo difícil no fueron las fórmulas, sino cómo interactúan. Mantener puros todos ' +
                        'los módulos y reunir las relaciones en un solo orquestador hizo que esas ' +
                        'interacciones fueran visibles y comprobables. «No se puede comprobar» es un ' +
                        'resultado de pleno derecho, no un error, y eso hace la app más fiable, no más ' +
                        'incompleta. Tratar la situación legal como datos versionados con fecha de ' +
                        'caducidad convierte una actualización anual olvidada en un build fallido en ' +
                        'lugar de una respuesta equivocada. Y minimizar los datos funciona mejor como ' +
                        'arquitectura: la comprobación anónima no puede filtrar lo que no tiene forma de ' +
                        'guardar.',
                },
            ],
        },
    },
    pixelboard: {
        de: {
            title: 'Pixelboard – Live-Scoreboard für Gaming-Events',
            summary:
                'Ein Live-Scoreboard für Gaming-Turniere und Workshops, gebaut für den Future ' +
                'Space Kassel. Ergebnisse werden auf einem Tablet eingetragen und erscheinen ohne ' +
                'Refresh auf der Leinwand. Rundenzeiten, Tore und Punkte fließen in eine faire ' +
                'Gesamtwertung, und die Siegerehrung lässt sich Schritt für Schritt enthüllen.',
            sections: [
                {
                    heading: 'Situation',
                    body:
                        'Der Future Space Kassel ist ein Social Club, der Gaming-bezogene ' +
                        'Bildungsveranstaltungen anbietet, vor allem für Kinder und Jugendliche: ' +
                        'Turniere, Workshops und Eventabende. Dabei laufen mehrere Disziplinen parallel, ' +
                        'etwa ein Rennspiel auf Zeit, ein Sportspiel im Direktduell und ein Arcade-Spiel ' +
                        'auf Punkte. Eine gemeinsame, sichtbare Wertung gab es nicht. Ergebnisse auf ' +
                        'Papier oder in einer Tabelle sieht das Publikum nicht, und Rundenzeiten, Tore ' +
                        'und Punkte lassen sich nicht einfach zu einem Gesamtsieg zusammenrechnen.',
                },
                {
                    heading: 'Aufgabe',
                    body:
                        'Ein Scoreboard bauen, das im Kino auf der großen Leinwand vor vielen Kindern ' +
                        'funktioniert und sich danach für Workshops weiterverwenden lässt. Eingabe und ' +
                        'Anzeige mussten getrennte Geräte sein, ohne manuellen Refresh dazwischen. Die ' +
                        'Gesamtwertung musste über völlig unterschiedliche Messgrößen hinweg fair sein, ' +
                        'auch bei Gleichstand. Das Board sollte auf große Entfernung lesbar sein, ' +
                        'bedienbar für Betreuer:innen, die nebenbei ein Event leiten, und flexibel genug ' +
                        'für Einzel- und Teamturniere, beliebige Spiele und mehrere Veranstalter mit ' +
                        'eigenem Konto.',
                },
                {
                    heading: 'Umsetzung',
                    body:
                        'Board, Siegerehrung und Control-Panel sind drei Ansichten einer React-App, ' +
                        'dahinter stehen Express 5, MongoDB und Socket.IO. REST schreibt, der Socket ' +
                        'verteilt nur: Nach jedem Ergebnis berechnet der Server den kompletten ' +
                        'Board-Zustand neu und schickt ihn ganz statt als Delta, sodass eine kurz ' +
                        'getrennte Leinwand mit dem nächsten Ereignis wieder stimmt. Ein Polling alle 30 ' +
                        'Sekunden dient als Sicherheitsnetz. In die Gesamtwertung zählt nur die ' +
                        'Platzierung, nie der Rohwert; so sind Millisekunden und Tore ohne Umrechnung ' +
                        'vergleichbar. Bei geteiltem Rang werden die Punkte der belegten Plätze ' +
                        'gemittelt, die Punktsumme bleibt dadurch konstant, und Gleichstände in der ' +
                        'Gesamtwertung löst die olympische Zählweise auf: mehr erste Plätze, dann mehr ' +
                        'zweite. Direktduelle laufen über eine Tabelle mit Tordifferenz. Rangliste, ' +
                        'Punkte, Gesamtwertung und Ansagen sind reine Funktionen auf einfachen Objekten, ' +
                        'testgetrieben entstanden und ohne Datenbankzugriff. Zod-Schemata in einem ' +
                        'geteilten Ordner bilden einen gemeinsamen Vertrag für Client und Server. Alle ' +
                        'Maße hängen an einer Canvas-Einheit, weil die Auflösung der Leinwand vorher ' +
                        'nicht bekannt war. Die Konten nutzen scrypt-Hashes, httpOnly-Sitzungscookies, ' +
                        'E-Mail-Bestätigung und Quoten; Zugriffe auf Daten anderer Veranstalter enden mit ' +
                        '404. Ausgeliefert wird alles als ein Docker-Container auf meinem eigenen Server, ' +
                        'erreichbar über einen Cloudflare Tunnel.',
                },
                {
                    heading: 'Ergebnis',
                    body:
                        'Das Board lief bei einem Eventabend im Kino live auf der großen Leinwand. Die ' +
                        'Kinder verfolgten ihre Platzierungen und Überholmanöver in Echtzeit, während die ' +
                        'Ergebnisse am Rand auf dem Tablet eingetragen wurden; die Leinwand musste den ' +
                        'ganzen Abend nicht angefasst werden. Aus dem Werkzeug für ein einzelnes Event ' +
                        'ist ein wiederverwendbares Produkt geworden: Veranstalter legen eigene Turniere, ' +
                        'Spiele und Teams an, und der Future Space hat es sowohl bei Events auf der ' +
                        'Kinoleinwand als auch in seinen Workshops eingesetzt. Mehr als 100 ' +
                        'automatisierte Tests decken Wertungslogik, Anmeldung und E-Mails ab.',
                },
                {
                    heading: 'Fazit & Lessons Learned',
                    body:
                        'Den ganzen Zustand statt einzelner Deltas zu schicken war die einfachste ' +
                        'Entscheidung mit der größten Wirkung: Die Nutzlast liegt bei wenigen Kilobyte, ' +
                        'und Client und Server können nicht auseinanderlaufen. Die Wertung nach ' +
                        'Platzierung klärte die Frage der Fairness, bevor Code entstand, und die Regeln ' +
                        'testgetrieben zu schreiben zahlte sich vor allem bei Gleichständen aus, wo die ' +
                        'Intuition oft falsch liegt. Auch die Trennung von Eingabe und Anzeige prägte das ' +
                        'Design: Eine Leinwand ohne ein einziges Bedienelement kann mitten im Event ' +
                        'niemand falsch bedienen.',
                },
            ],
        },
        es: {
            title: 'Pixelboard – Marcador en vivo para eventos gaming',
            summary:
                'Un marcador en vivo para torneos y talleres de videojuegos, creado para Future ' +
                'Space Kassel. Los resultados se introducen en una tableta y aparecen en la ' +
                'pantalla grande sin recargar. Tiempos por vuelta, goles y puntos se combinan en ' +
                'una clasificación general justa, y la entrega de premios se puede revelar paso a ' +
                'paso.',
            sections: [
                {
                    heading: 'Situación',
                    body:
                        'Future Space Kassel es un club social que organiza actividades educativas en ' +
                        'torno a los videojuegos, sobre todo para niños y jóvenes: torneos, talleres y ' +
                        'noches de evento. Varias disciplinas se juegan en paralelo, por ejemplo un juego ' +
                        'de carreras contrarreloj, uno deportivo en duelos directos y un arcade por ' +
                        'puntos. No había una clasificación común y visible. El público no ve los ' +
                        'resultados anotados en papel o en una hoja de cálculo, y los tiempos, goles y ' +
                        'puntos no se pueden sumar sin más para obtener un ganador general.',
                },
                {
                    heading: 'Tarea',
                    body:
                        'Construir un marcador que funcione en la pantalla de un cine ante muchos niños y ' +
                        'que después se pueda reutilizar en talleres. La entrada de datos y la ' +
                        'visualización debían ser dispositivos separados, sin recarga manual entre ellos. ' +
                        'La clasificación general tenía que ser justa entre métricas completamente ' +
                        'distintas, también en caso de empate. El marcador debía leerse a distancia, ' +
                        'poder manejarlo el personal mientras dirige un evento y ser lo bastante flexible ' +
                        'para torneos individuales y por equipos, cualquier juego y varios organizadores ' +
                        'con cuenta propia.',
                },
                {
                    heading: 'Acción',
                    body:
                        'El marcador, la entrega de premios y el panel de control son tres vistas de una ' +
                        'misma app React, respaldada por Express 5, MongoDB y Socket.IO. REST escribe y ' +
                        'el socket solo distribuye: tras cada resultado, el servidor recalcula el estado ' +
                        'completo del marcador y lo envía entero en lugar de un delta, de modo que una ' +
                        'pantalla que perdió la conexión un momento vuelve a ser correcta con el ' +
                        'siguiente evento. Un sondeo cada 30 segundos sirve de red de seguridad. En la ' +
                        'clasificación general solo cuenta el puesto, nunca el valor bruto, lo que hace ' +
                        'comparables milisegundos y goles sin conversión. En los empates se promedian los ' +
                        'puntos de los puestos ocupados, así que el total de puntos se mantiene ' +
                        'constante, y los empates en la general se resuelven con el criterio olímpico: ' +
                        'más primeros puestos, después más segundos. Los duelos directos usan una tabla ' +
                        'con diferencia de goles. La clasificación, los puntos, el cómputo general y los ' +
                        'anuncios son funciones puras sobre objetos simples, escritas empezando por las ' +
                        'pruebas y sin acceso a la base de datos. Los esquemas Zod de una carpeta ' +
                        'compartida forman un único contrato para cliente y servidor. Todas las medidas ' +
                        'dependen de una unidad de lienzo, porque la resolución de la pantalla no se ' +
                        'conocía de antemano. Las cuentas usan hashes scrypt, cookies de sesión httpOnly, ' +
                        'verificación por correo y cuotas; el acceso a datos de otro organizador devuelve ' +
                        'un 404. Todo se entrega como un único contenedor Docker en mi propio servidor, ' +
                        'accesible mediante un Cloudflare Tunnel.',
                },
                {
                    heading: 'Resultado',
                    body:
                        'El marcador funcionó en directo en la pantalla grande durante una noche de ' +
                        'evento en un cine. Los niños siguieron sus puestos y adelantamientos en tiempo ' +
                        'real mientras los resultados se introducían en una tableta a un lado, y no hubo ' +
                        'que tocar la pantalla en toda la noche. Una herramienta para un solo evento se ' +
                        'convirtió en un producto reutilizable: los organizadores crean sus propios ' +
                        'torneos, juegos y equipos, y Future Space lo ha usado tanto en eventos en la ' +
                        'pantalla del cine como en sus talleres. Más de 100 pruebas automatizadas cubren ' +
                        'la lógica de puntuación, la autenticación y los correos.',
                },
                {
                    heading: 'Conclusiones clave',
                    body:
                        'Enviar el estado completo en lugar de deltas fue la decisión más sencilla y la ' +
                        'de mayor efecto: son solo unos pocos kilobytes, y cliente y servidor no pueden ' +
                        'divergir. Clasificar por puestos resolvió la cuestión de la equidad antes de ' +
                        'escribir código, y empezar las reglas de puntuación por las pruebas compensó ' +
                        'sobre todo en los empates, donde la intuición suele fallar. Separar entrada y ' +
                        'visualización también marcó el diseño: una pantalla sin un solo control no se ' +
                        'puede manejar mal en mitad de un evento.',
                },
            ],
        },
    },
};
