export type Locale = 'fr' | 'en' | 'es'

const translations = new Map<string, Record<Exclude<Locale, 'fr'>, string>>()
const englishSourceTranslations = new Map<string, { fr: string; es: string }>()

const rows = `
Accueil|Home|Inicio
Le Groupe|The Group|El Grupo
Expertises|Expertise|Especialidades
Secteurs & OHADA|Sectors & OHADA|Sectores y OHADA
Nos offres|Our services|Nuestros servicios
Ressources|Resources|Recursos
Contact|Contact|Contacto
Parlons de votre projet|Let's discuss your project|Hablemos de su proyecto
VIVIER DE COMPÉTENCES ET DE STRATÉGIES|A POOL OF EXPERTISE AND STRATEGIES|RESERVA DE COMPETENCIAS Y ESTRATEGIAS
Choisir la langue|Choose language|Elegir idioma
Anglais|English|Inglés
Espagnol|Spanish|Español
Fermer le menu|Close menu|Cerrar menú
Ouvrir le menu|Open menu|Abrir menú
Aller au contenu principal|Skip to main content|Saltar al contenido principal
Nos métiers|Our expertise|Nuestras áreas de especialización
Accompagnements|Our support|Acompañamiento
Guides & ressources|Guides & resources|Guías y recursos
Questions fréquentes|Frequently asked questions|Preguntas frecuentes
Échangeons|Let's talk|Hablemos
Une question ou un projet à structurer ? Présentez-nous votre besoin.|A question or a project to structure? Tell us what you need.|¿Tiene una pregunta o un proyecto que estructurar? Cuéntenos qué necesita.
Préparer un diagnostic|Prepare for a diagnostic|Preparar un diagnóstico
Aide & service client|Help & customer service|Ayuda y atención al cliente
Contacter ATTIC|Contact ATTIC|Contactar con ATTIC
Informations légales|Legal information|Información legal
Confidentialité|Privacy|Privacidad
Cookies|Cookies|Cookies
Les contenus de ce site sont présentés à titre informatif.|The content on this website is provided for informational purposes only.|El contenido de este sitio web se ofrece únicamente con fines informativos.
Cabinet de conseil en gestion, ingénierie financière et opérationnelle.|A management, financial and operational engineering consulting firm.|Consultora de gestión, ingeniería financiera y operativa.
Une approche transversale|A cross-disciplinary approach|Un enfoque transversal
Comprendre la situation avant de recommander une action.|Understand the situation before recommending an action.|Comprender la situación antes de recomendar una acción.
Une décision importante mobilise souvent plusieurs sujets à la fois : organisation, ressources, financement, responsabilités et calendrier. Les examiner ensemble aide à mieux définir les prochaines étapes.|An important decision often involves several issues at once: organization, resources, financing, responsibilities, and timing. Considering them together helps define the next steps.|Una decisión importante suele implicar varios aspectos a la vez: organización, recursos, financiación, responsabilidades y plazos. Analizarlos en conjunto ayuda a definir los próximos pasos.
Voir comment nous travaillons|See how we work|Conozca nuestra forma de trabajar
Le Groupe ATTIC|The ATTIC Group|El Grupo ATTIC
Un regard transversal sur vos enjeux.|A cross-disciplinary perspective on your challenges.|Una visión transversal de sus retos.
La gestion, la finance et les contraintes opérationnelles se rencontrent dans les décisions qui font avancer une organisation.|Management, finance, and operational requirements come together in the decisions that move an organization forward.|La gestión, las finanzas y los requisitos operativos convergen en las decisiones que impulsan una organización.
ATTIC SAS met ces expertises en dialogue pour vous aider à mieux comprendre votre situation, explorer vos options et définir une démarche adaptée à vos objectifs.|ATTIC SAS brings these areas of expertise together to help you better understand your situation, explore your options, and define an approach suited to your goals.|ATTIC SAS combina estas especialidades para ayudarle a comprender mejor su situación, explorar sus opciones y definir un enfoque adaptado a sus objetivos.
Découvrir le Groupe|Discover the Group|Descubrir el Grupo
Notre raison d’être|Our purpose|Nuestro propósito
Un vivier de compétences et de stratégies.|A pool of expertise and strategies.|Una reserva de competencias y estrategias.
Nos expertises|Our expertise|Nuestras especialidades
Des compétences complémentaires, mobilisées autour de vos priorités.|Complementary expertise focused on your priorities.|Competencias complementarias al servicio de sus prioridades.
En savoir plus|Learn more|Más información
Le Groupe|The Group|El Grupo
Nos filiales, en préparation.|Our subsidiaries, in preparation.|Nuestras filiales, en preparación.
Découvrir les filiales|Discover our subsidiaries|Descubrir las filiales
Découvrir|Discover|Descubrir
Coming soon, details to be confirmed|Coming soon, details to be confirmed|Próximamente; detalles por confirmar
Notre démarche|Our approach|Nuestro enfoque
Un accompagnement lisible, du premier échange au bilan.|Clear support, from the first conversation to the review.|Un acompañamiento claro, desde la primera conversación hasta la evaluación.
Voir les étapes|See the steps|Ver las etapas
Échange|Discussion|Conversación
Diagnostic|Diagnostic|Diagnóstico
Proposition|Proposal|Propuesta
Accompagnement|Support|Acompañamiento
Un premier échange|An initial conversation|Una primera conversación
Votre projet commence par une conversation.|Your project starts with a conversation.|Su proyecto empieza con una conversación.
Nous contacter|Contact us|Contáctenos
Des compétences au service des projets qui comptent.|Expertise for projects that matter.|Competencias al servicio de proyectos importantes.
ATTIC SAS associe conseil en gestion, ingénierie financière et réglementaire au sein d’une approche transversale.|ATTIC SAS brings management consulting, financial engineering, and regulatory engineering together in a cross-disciplinary approach.|ATTIC SAS combina consultoría de gestión, ingeniería financiera y regulatoria en un enfoque transversal.
Notre vision|Our vision|Nuestra visión
Préserver les ressources. Structurer l’action. Préparer l’avenir.|Preserve resources. Structure action. Prepare for the future.|Preservar los recursos. Estructurar la acción. Preparar el futuro.
Le grenier africain qui inspire notre emblème évoque la préservation des ressources et la transmission des savoirs. Cette image guide notre manière d’aborder les projets : comprendre ce qui existe, identifier ce qui peut être renforcé et bâtir des choix durables.|The African granary that inspires our emblem evokes the preservation of resources and the passing on of knowledge. It guides how we approach projects: understand what exists, identify what can be strengthened, and build sustainable choices.|El granero africano que inspira nuestro emblema evoca la preservación de los recursos y la transmisión del conocimiento. Esta imagen guía nuestro enfoque de los proyectos: comprender lo que existe, identificar lo que puede reforzarse y construir opciones sostenibles.
Nous intervenons en appui des décideurs, des entreprises et des porteurs de projets, dans le respect du cadre et du périmètre définis ensemble.|We support decision-makers, businesses, and project leaders within the framework and scope agreed together.|Apoyamos a responsables de decisiones, empresas y promotores de proyectos dentro del marco y el alcance acordados.
Un symbole de préservation et de transmission|A symbol of preservation and continuity|Un símbolo de preservación y transmisión
Un repère visuel pour une ambition tournée vers la structuration et la continuité.|A visual reference for an ambition focused on structure and continuity.|Una referencia visual para una ambición centrada en la estructura y la continuidad.
Nos repères|Our principles|Nuestros principios
Une façon de travailler fondée sur la confiance.|A way of working built on trust.|Una forma de trabajar basada en la confianza.
Clarté|Clarity|Claridad
Rendre les enjeux, les options et les arbitrages plus compréhensibles.|Make challenges, options, and trade-offs easier to understand.|Facilitar la comprensión de los retos, las opciones y las decisiones.
Exigence|High standards|Exigencia
Travailler avec méthode, attention et respect des objectifs convenus.|Work methodically, carefully, and in line with agreed objectives.|Trabajar con método, atención y respeto por los objetivos acordados.
Transmission|Knowledge sharing|Transmisión
Faire grandir les compétences et l’autonomie des organisations accompagnées.|Strengthen the skills and autonomy of the organizations we support.|Desarrollar las competencias y la autonomía de las organizaciones acompañadas.
Environnement|Environment|Medio ambiente
Une politique pour GROUPE ATTIC et ATTIC SAS.|A policy for GROUPE ATTIC and ATTIC SAS.|Una política para GROUPE ATTIC y ATTIC SAS.
The Group places the preservation of the African granary at the heart of its vision: protecting what nourishes, what builds and what is passed on.|El Grupo sitúa la preservación del granero africano en el centro de su visión: proteger lo que alimenta, lo que construye y lo que se transmite.|El Grupo sitúa la preservación del granero africano en el centro de su visión: proteger lo que alimenta, lo que construye y lo que se transmite.
Lire la politique environnementale et écologique|Read the environmental and ecological policy|Leer la política medioambiental y ecológica
Une méthode structurée, construite avec vous.|A structured approach, built with you.|Un método estructurado, creado con usted.
Chaque mission est adaptée au contexte, aux objectifs et aux ressources disponibles.|Each assignment is tailored to the context, objectives, and available resources.|Cada misión se adapta al contexto, los objetivos y los recursos disponibles.
Le cycle d’accompagnement|The support cycle|El ciclo de acompañamiento
Un projet se construit étape par étape.|A project is built step by step.|Un proyecto se construye paso a paso.
Sélectionnez une étape pour explorer le parcours. La réserve qui inspire le grenier ATTIC se remplit progressivement.|Select a stage to explore the journey. The storehouse that inspires the ATTIC granary fills progressively.|Seleccione una etapa para explorar el recorrido. El granero que inspira el emblema de ATTIC se llena progresivamente.
Un cadre clair|A clear framework|Un marco claro
Des attentes et des livrables convenus à l’avance.|Agreed expectations and deliverables.|Expectativas y resultados acordados de antemano.
Avant le démarrage, nous précisons le périmètre, les interlocuteurs, les conditions d’intervention et les livrables dans une proposition écrite. Toute mission débute après validation de ce cadre.|Before work begins, we set out the scope, contacts, terms of engagement, and deliverables in a written proposal. Every assignment starts once this framework is approved.|Antes de empezar, definimos el alcance, los interlocutores, las condiciones de intervención y los resultados en una propuesta escrita. Cada misión comienza una vez aprobado este marco.
Ce que nous cherchons à apporter|What we aim to provide|Lo que buscamos aportar
Une lecture partagée de la situation, des options explicites et des prochaines étapes réalistes.|A shared understanding of the situation, clear options, and realistic next steps.|Una comprensión compartida de la situación, opciones claras y próximos pasos realistas.
Discuter de votre besoin|Discuss your needs|Hablar de sus necesidades
Étapes du cycle d’accompagnement|Stages in the support cycle|Etapas del ciclo de acompañamiento
Grenier illustrant|Granary illustrating|Granero que ilustra
étape(s) explorée(s) sur|stage(s) explored out of|etapa(s) explorada(s) de
Ce que recouvre cette expertise|What this expertise covers|Qué abarca esta especialidad
Un accompagnement cadré autour de votre situation.|Support tailored to your situation.|Un acompañamiento adaptado a su situación.
Les sujets ci-dessous sont des exemples de travaux possibles. Le périmètre, les livrables et les responsabilités d’ATTIC doivent être confirmés dans la proposition propre à chaque mission.|The topics below are examples of possible work. ATTIC's scope, deliverables, and responsibilities must be confirmed in the proposal for each assignment.|Los temas siguientes son ejemplos de posibles trabajos. El alcance, los resultados y las responsabilidades de ATTIC deben confirmarse en la propuesta de cada misión.
Situations concernées|Relevant situations|Situaciones pertinentes
À qui cette expertise peut-elle être utile ?|Who can benefit from this expertise?|¿A quién puede resultar útil esta especialidad?
Exemples de sujets|Example topics|Ejemplos de temas
Le travail peut porter sur :|The work may cover:|El trabajo puede abarcar:
Livrables possibles|Possible deliverables|Resultados posibles
Un résultat défini au cadrage|An outcome defined at the outset|Un resultado definido al inicio
La nature des documents remis dépend du mandat accepté et des informations disponibles.|The documents provided depend on the accepted mandate and the information available.|Los documentos entregados dependen del mandato aceptado y de la información disponible.
Questions de préparation|Preparation questions|Preguntas de preparación
Les questions utiles avant de démarrer.|Useful questions before getting started.|Preguntas útiles antes de empezar.
Limite importante :|Important limitation:|Límite importante:
les informations de cette page ne sont pas un avis juridique. Toute consultation, représentation ou validation juridique réglementée doit être confiée à un professionnel habilité dans la juridiction concernée.|the information on this page is not legal advice. Any regulated legal consultation, representation, or validation must be entrusted to a qualified professional in the relevant jurisdiction.|la información de esta página no constituye asesoramiento jurídico. Toda consulta, representación o validación jurídica regulada debe confiarse a un profesional habilitado en la jurisdicción correspondiente.
les projections reposent sur des hypothèses et ne garantissent ni la rentabilité d’un projet, ni l’obtention d’un financement. Les décisions d’investissement et de placement restent à la charge du décideur.|projections are based on assumptions and do not guarantee a project's profitability or access to financing. Investment and placement decisions remain the decision-maker's responsibility.|las proyecciones se basan en hipótesis y no garantizan la rentabilidad de un proyecto ni la obtención de financiación. Las decisiones de inversión y colocación corresponden al responsable de la decisión.
Conseiller. Structurer. Faire avancer.|Advise. Structure. Move forward.|Asesorar. Estructurar. Avanzar.
Trois domaines d’expertise complémentaires, ainsi que des programmes d’accompagnement et de formation.|Three complementary areas of expertise, alongside support and training programs.|Tres áreas de especialización complementarias, junto con programas de acompañamiento y formación.
Programme ATTIC|ATTIC program|Programa ATTIC
adapté à vos objectifs.|tailored to your objectives.|adaptado a sus objetivos.
Le format, le calendrier et les modalités sont définis après un échange de cadrage.|The format, schedule, and arrangements are defined after an initial scoping discussion.|El formato, el calendario y las modalidades se definen tras una conversación inicial de encuadre.
Notre approche|Our approach|Nuestro enfoque
Un contenu utile, défini à partir des situations concrètes rencontrées par vos équipes.|Useful content shaped by the real situations your teams face.|Contenido útil, definido a partir de las situaciones concretas de sus equipos.
Découvrir cette expertise|Explore this area of expertise|Descubrir esta especialidad
Programmes complémentaires|Additional programs|Programas complementarios
Apprendre et avancer avec les bonnes ressources.|Learn and progress with the right resources.|Aprender y avanzar con los recursos adecuados.
Préparer un diagnostic|Prepare for a diagnostic|Preparar un diagnóstico
Décrire mon besoin|Describe my needs|Describir mis necesidades
Proposition sur mesure|Tailored proposal|Propuesta a medida
À qui cette expertise peut-elle être utile ?|Who can benefit from this expertise?|¿A quién puede resultar útil esta especialidad?
Repère juridique|Legal reference|Referencia jurídica
L’espace OHADA|The OHADA region|El espacio OHADA
Le droit OHADA harmonise plusieurs matières du droit des affaires dans ses États membres. L’application concrète dépend de la matière, des textes en vigueur et des règles nationales complémentaires.|OHADA law harmonizes several areas of business law across its member states. Its application depends on the subject, the texts in force, and any complementary national rules.|El derecho OHADA armoniza varias materias del derecho mercantil en sus Estados miembros. Su aplicación depende de la materia, los textos vigentes y las normas nacionales complementarias.
Explorer les Actes uniformes|Explore the Uniform Acts|Explorar los Actos Uniformes
17 États membres|17 member states|17 Estados miembros
Choisir un pays|Choose a country|Elegir un país
Choisir un État membre de l’OHADA|Choose an OHADA member state|Elegir un Estado miembro de OHADA
Les Actes uniformes OHADA s’appliquent aux matières qu’ils régissent. Les formalités et procédures locales peuvent différer ; aucune procédure spécifique à ce pays n’est détaillée ici sans validation locale.|OHADA Uniform Acts apply to the matters they govern. Local formalities and procedures may differ; no country-specific procedure is detailed here without local validation.|Los Actos Uniformes de OHADA se aplican a las materias que regulan. Los trámites y procedimientos locales pueden variar; aquí no se detalla ningún procedimiento específico de un país sin validación local.
Vérifier les sources officielles|Check official sources|Consultar las fuentes oficiales
La liste des États et les règles applicables peuvent évoluer ; vérifiez-les pour chaque projet.|The list of member states and applicable rules may change; verify them for each project.|La lista de Estados y las normas aplicables pueden cambiar; verifíquelas para cada proyecto.
OHADA · Sources officielles|OHADA · Official sources|OHADA · Fuentes oficiales
Trouver les Actes uniformes applicables.|Find the applicable Uniform Acts.|Encontrar los Actos Uniformes aplicables.
Un point de départ pour rechercher les textes officiels et préparer les vérifications propres à votre projet.|A starting point for finding official texts and preparing checks specific to your project.|Un punto de partida para buscar los textos oficiales y preparar las comprobaciones específicas de su proyecto.
Commencer par le texte|Start with the text|Empezar por el texto
Vérifiez la matière, la version et la date d’entrée en vigueur.|Check the subject, version, and effective date.|Verifique la materia, la versión y la fecha de entrada en vigor.
L’OHADA publie les Actes uniformes qui harmonisent des domaines du droit des affaires dans les États membres. Les textes applicables dépendent de la question posée et peuvent être complétés par des règles nationales, notamment pour certaines formalités et procédures.|OHADA publishes Uniform Acts that harmonize areas of business law in its member states. Applicable texts depend on the question and may be supplemented by national rules, particularly for certain formalities and procedures.|OHADA publica Actos Uniformes que armonizan ámbitos del derecho mercantil en sus Estados miembros. Los textos aplicables dependen de la cuestión y pueden complementarse con normas nacionales, especialmente para ciertos trámites y procedimientos.
Avant toute décision, identifiez l’État concerné, l’activité, les parties et la date pertinente. Consultez la version officielle à jour et demandez un avis professionnel adapté aux enjeux de votre situation.|Before making a decision, identify the relevant state, activity, parties, and date. Consult the current official version and seek professional advice suited to your circumstances.|Antes de decidir, identifique el Estado, la actividad, las partes y la fecha pertinentes. Consulte la versión oficial vigente y solicite asesoramiento profesional adecuado a su situación.
Consulter les Actes uniformes officiels|Consult the official Uniform Acts|Consultar los Actos Uniformes oficiales
Liste de vérification|Checklist|Lista de verificación
Avant de vous appuyer sur un texte|Before relying on a text|Antes de basarse en un texto
Confirmez l’État membre concerné et la juridiction compétente.|Confirm the relevant member state and competent jurisdiction.|Confirme el Estado miembro y la jurisdicción competente.
Identifiez la matière précise et l’Acte uniforme correspondant.|Identify the specific subject and corresponding Uniform Act.|Identifique la materia concreta y el Acto Uniforme correspondiente.
Contrôlez la version publiée et sa date d’application.|Check the published version and its effective date.|Compruebe la versión publicada y su fecha de aplicación.
Vérifiez les formalités locales auprès d’une source officielle.|Verify local formalities using an official source.|Verifique los trámites locales en una fuente oficial.
Consultez un professionnel habilité pour toute situation engageante.|Consult a qualified professional for any binding matter.|Consulte a un profesional habilitado para cualquier situación vinculante.
Information générale uniquement :|General information only:|Solo información general:
cette page ne reproduit pas l’intégralité des textes, ne suit pas leurs mises à jour en temps réel et ne constitue pas un avis juridique. Le site officiel de l’OHADA fait autorité pour consulter les publications.|this page does not reproduce the full texts, track updates in real time, or constitute legal advice. The official OHADA website is the authoritative source for publications.|esta página no reproduce los textos íntegros, no sigue sus actualizaciones en tiempo real ni constituye asesoramiento jurídico. El sitio oficial de OHADA es la fuente autorizada de sus publicaciones.
Une proposition adaptée à votre besoin réel.|A proposal tailored to your actual needs.|Una propuesta adaptada a sus necesidades reales.
Nous ne publions pas de forfaits ou de tarifs génériques : le périmètre et les honoraires sont précisés dans une proposition écrite après échange.|We do not publish generic packages or rates: the scope and fees are set out in a written proposal after discussion.|No publicamos paquetes ni tarifas genéricos: el alcance y los honorarios se detallan en una propuesta escrita tras conversar.
Comprendre la situation, les objectifs, les contraintes et les premières options.|Understand the situation, objectives, constraints, and initial options.|Comprender la situación, los objetivos, las limitaciones y las primeras opciones.
Mobiliser une ou plusieurs expertises sur un périmètre et des livrables convenus.|Bring one or more areas of expertise to bear within an agreed scope and deliverables.|Movilizar una o varias especialidades dentro de un alcance y unos resultados acordados.
Soutenir la mise en œuvre, les arbitrages et le suivi des prochaines étapes.|Support implementation, decision-making, and follow-up on next steps.|Apoyar la implementación, la toma de decisiones y el seguimiento de los próximos pasos.
Échanger sur votre projet|Discuss your project|Hablar de su proyecto
Nos forfaits|Our packages|Nuestros paquetes
Des accompagnements structurés.|Structured support.|Acompañamiento estructurado.
Diaspora|Diaspora|Diáspora
Préparer un projet d’investissement avec méthode.|Prepare an investment project methodically.|Preparar un proyecto de inversión con método.
Nous pouvons aider à clarifier les objectifs, organiser les premières analyses et identifier les questions à traiter avant de décider. Les services et le périmètre sont définis au cas par cas.|We can help clarify objectives, organize initial analyses, and identify questions to address before making a decision. Services and scope are defined on a case-by-case basis.|Podemos ayudar a aclarar objetivos, organizar los análisis iniciales e identificar las cuestiones que deben abordarse antes de decidir. Los servicios y el alcance se definen caso por caso.
En savoir plus|Learn more|Más información
Développement des compétences|Skills development|Desarrollo de competencias
Coaching & formation|Coaching & training|Coaching y formación
Des formats ciblés, construits à partir des besoins des dirigeants et des équipes.|Focused formats designed around the needs of leaders and teams.|Formatos específicos diseñados a partir de las necesidades de los directivos y los equipos.
Comment ça fonctionne|How it works|Cómo funciona
Un processus simple et transparent.|A simple and transparent process.|Un proceso sencillo y transparente.
Échange initial|Initial discussion|Conversación inicial
Analyse du besoin|Needs analysis|Análisis de necesidades
Proposition écrite|Written proposal|Propuesta escrita
Accord avant mission|Agreement before work begins|Acuerdo antes de iniciar la misión
Une demande d’information n’engage ni le client ni ATTIC SAS. Toute prestation fait l’objet d’un périmètre, de conditions et d’honoraires validés par écrit avant son démarrage.|An information request does not bind the client or ATTIC SAS. Every service is subject to a scope, terms, and fees approved in writing before work begins.|Una solicitud de información no compromete al cliente ni a ATTIC SAS. Todo servicio requiere la aprobación por escrito del alcance, las condiciones y los honorarios antes de comenzar.
Outil d’orientation|Guidance tool|Herramienta de orientación
Quel est le bon point de départ ?|Where is the best place to start?|¿Por dónde conviene empezar?
Répondez à trois questions pour repérer une expertise et une ressource à explorer. Cet outil ne choisit pas un forfait et ne calcule aucun tarif.|Answer three questions to identify an area of expertise and a resource to explore. This tool does not select a package or calculate a price.|Responda a tres preguntas para identificar una especialidad y un recurso que explorar. Esta herramienta no elige un paquete ni calcula precios.
1. Quel sujet vous concerne le plus ?|1. Which topic concerns you most?|1. ¿Qué tema le interesa más?
Choisir une expertise|Choose an area of expertise|Elegir una especialidad
2. Où en êtes-vous ?|2. Where are you in the process?|2. ¿En qué etapa se encuentra?
Choisir une étape|Choose a stage|Elegir una etapa
Je clarifie le besoin|I am clarifying the need|Estoy aclarando la necesidad
Je prépare une décision|I am preparing to make a decision|Estoy preparando una decisión
Je veux organiser la mise en œuvre|I want to organize implementation|Quiero organizar la implementación
Je veux développer des compétences|I want to develop skills|Quiero desarrollar competencias
3. Quel est votre horizon ?|3. What is your timeframe?|3. ¿Cuál es su horizonte temporal?
Choisir un horizon|Choose a timeframe|Elegir un horizonte
Dans les prochaines semaines|Within the next few weeks|En las próximas semanas
Dans les prochains mois|Within the next few months|En los próximos meses
J’explore sans échéance fixée|I am exploring without a set deadline|Estoy explorando sin un plazo definido
Votre point de départ|Your starting point|Su punto de partida
Votre besoin semble d’abord porter sur|Your initial need seems to be|Su necesidad parece centrarse inicialmente en
Ce repère est indicatif, pas une recommandation professionnelle.|This is an indicative guide, not professional advice.|Esta orientación es indicativa y no constituye una recomendación profesional.
Explorer cette expertise|Explore this area of expertise|Explorar esta especialidad
Lire :|Read:|Leer:
Aucun tarif ni forfait n’est renseigné dans les informations fournies à ce site. Les honoraires ne sont communiqués qu’après cadrage et validation d’une proposition écrite.|No rates or packages have been provided to this website. Fees are communicated only after scoping and approval of a written proposal.|No se han proporcionado tarifas ni paquetes a este sitio. Los honorarios solo se comunican tras definir el alcance y aprobar una propuesta escrita.
Préparer un diagnostic guidé|Prepare a guided diagnostic|Preparar un diagnóstico guiado
Outil de préparation|Preparation tool|Herramienta de preparación
Préparer un diagnostic, étape par étape.|Prepare for a diagnostic, step by step.|Preparar un diagnóstico, paso a paso.
Quelques questions pour organiser votre réflexion et repérer les informations utiles avant un premier échange.|A few questions to organize your thinking and identify useful information before an initial discussion.|Algunas preguntas para organizar sus ideas e identificar información útil antes de una primera conversación.
Un repère, pas un avis|A guide, not professional advice|Una orientación, no un dictamen
Clarifiez votre demande avant de décider.|Clarify your request before making a decision.|Aclare su solicitud antes de decidir.
Ce parcours ne réalise pas un diagnostic professionnel et ne transmet aucune réponse. Vos choix restent dans cette page et sont effacés lorsque vous la quittez.|This tool does not perform a professional diagnostic or transmit any responses. Your selections stay on this page and are cleared when you leave.|Esta herramienta no realiza un diagnóstico profesional ni transmite respuestas. Sus selecciones permanecen en esta página y se borran al salir.
Ne saisissez aucune information personnelle, confidentielle ou financière dans cet outil.|Do not enter personal, confidential, or financial information in this tool.|No introduzca información personal, confidencial o financiera en esta herramienta.
Quel sujet souhaitez-vous éclaircir ?|What would you like to clarify?|¿Qué tema desea aclarar?
Organisation et gestion|Organization and management|Organización y gestión
Financement ou prévisions|Financing or forecasts|Financiación o previsiones
Cadre réglementaire ou formalités|Regulatory framework or formalities|Marco regulatorio o trámites
Prise de recul ou décision|Reflection or decision-making|Reflexión o toma de decisiones
Compétences à renforcer|Skills to develop|Competencias que desea reforzar
Quelle est votre priorité immédiate ?|What is your immediate priority?|¿Cuál es su prioridad inmediata?
Comprendre la situation|Understand the situation|Comprender la situación
Comparer des options|Compare options|Comparar opciones
Structurer les prochaines étapes|Structure the next steps|Estructurar los próximos pasos
Quel est votre horizon de travail ?|What is your timeframe?|¿Cuál es su horizonte de trabajo?
Je suis encore en phase d’exploration|I am still exploring|Aún estoy explorando
Votre récapitulatif|Your summary|Su resumen
Vous souhaitez|You would like to|Usted desea
comprendre la situation|understand the situation|comprender la situación
comparer des options|compare options|comparar opciones
structurer les prochaines étapes|structure the next steps|estructurar los próximos pasos
sans échéance arrêtée|with no set deadline|sin un plazo definido
Consulter le guide :|View the guide:|Consultar la guía:
Ce récapitulatif est une aide à la préparation uniquement. Il ne valide ni la faisabilité ni le résultat d’un projet.|This summary is for preparation only. It does not validate a project's feasibility or outcome.|Este resumen es únicamente una ayuda para la preparación. No valida la viabilidad ni el resultado de un proyecto.
Recommencer|Start again|Empezar de nuevo
Voir les modalités de contact|See contact options|Ver las opciones de contacto
Précédent|Previous|Anterior
Continuer|Continue|Continuar
Voir mon récapitulatif|View my summary|Ver mi resumen
Contact|Contact|Contacto
Parlons de votre projet.|Let's discuss your project.|Hablemos de su proyecto.
Décrivez-nous votre besoin pour préparer un premier échange.|Tell us what you need so we can prepare for an initial discussion.|Cuéntenos qué necesita para preparar una primera conversación.
Un échange de cadrage|An initial scoping discussion|Una conversación inicial de encuadre
Commençons par comprendre votre besoin.|Let's start by understanding your needs.|Empecemos por comprender sus necesidades.
Le formulaire ci-contre est une maquette d’interface et n’envoie pas encore les informations. Les coordonnées officielles seront publiées dès leur confirmation.|The form shown here is a mock-up and does not transmit information. Official contact details will be published once confirmed.|El formulario es una maqueta y todavía no envía información. Los datos oficiales de contacto se publicarán cuando estén confirmados.
Pour le moment, aucune adresse e-mail ni aucun numéro de téléphone n’est configuré sur ce site.|No email address or phone number is currently configured on this website.|Actualmente, este sitio web no tiene configurado ningún correo electrónico ni número de teléfono.
Formulaire de démonstration|Demo form|Formulario de demostración
Votre navigateur n’a transmis aucune information. Le formulaire doit être relié à un canal de contact officiel avant sa mise en production.|Your browser did not transmit any information. The form must be connected to an official contact channel before launch.|Su navegador no ha transmitido información. El formulario debe conectarse a un canal oficial de contacto antes de su puesta en producción.
Modifier le formulaire|Edit the form|Modificar el formulario
Prénom *|First name *|Nombre *
Nom *|Last name *|Apellidos *
E-mail *|Email *|Correo electrónico *
Téléphone|Phone|Teléfono
Organisation|Organization|Organización
Pays|Country|País
Sujet de votre demande|Subject of your request|Asunto de su solicitud
Choisir un sujet|Choose a subject|Elegir un tema
Votre message *|Your message *|Su mensaje *
J’ai compris que ce formulaire de démonstration n’envoie pas mes informations. *|I understand that this demo form does not send my information. *|Entiendo que este formulario de demostración no envía mi información. *
Vérifier le formulaire|Review the form|Revisar el formulario
Un écosystème de compétences.|An ecosystem of expertise.|Un ecosistema de competencias.
Découvrez les filiales et informations disponibles au sein de GROUPE ATTIC.|Discover the subsidiaries and information available within GROUPE ATTIC.|Descubra las filiales y la información disponible en GROUPE ATTIC.
Le grenier ATTIC|The ATTIC granary|El granero ATTIC
Les compartiments du Groupe.|The Group's compartments.|Los compartimentos del Grupo.
Compartiments des filiales du Groupe|Group subsidiary compartments|Compartimentos de las filiales del Grupo
Ouvrir|Open|Abrir
Découvrir cette filiale|Discover this subsidiary|Descubrir esta filial
Collaborer|Collaborate|Colaborar
Vous souhaitez rejoindre le réseau ou proposer un partenariat ?|Would you like to join the network or propose a partnership?|¿Desea unirse a la red o proponer una colaboración?
Présentez votre organisation, votre expérience ou votre proposition. Nous pourrons préciser ensemble le canal de réception des candidatures et les modalités adaptées.|Tell us about your organization, experience, or proposal. Together, we can identify the appropriate way to receive applications and the relevant arrangements.|Presente su organización, experiencia o propuesta. Juntos podremos definir el canal adecuado para recibir candidaturas y las modalidades correspondientes.
Prendre contact|Get in touch|Ponerse en contacto
Les candidatures et demandes de partenariat ne sont pas encore collectées par ce site. Utilisez la page Contact pour connaître l’état de configuration du formulaire.|This website does not yet collect applications or partnership requests. Visit the Contact page to check the form's status.|Este sitio todavía no recibe candidaturas ni solicitudes de colaboración. Consulte la página de contacto para conocer el estado del formulario.
Accéder au contact|Go to contact|Ir a contacto
Filiales du Groupe.|Group subsidiaries.|Filiales del Grupo.
Les fiches de filiales seront mises à disposition lorsque leurs informations seront confirmées.|Subsidiary profiles will be made available once their information has been confirmed.|Los perfiles de las filiales estarán disponibles cuando se confirme su información.
Filiale GROUPE ATTIC|GROUPE ATTIC subsidiary|Filial de GROUPE ATTIC
part of GROUPE ATTIC|part of GROUPE ATTIC|parte de GROUPE ATTIC
Emblème de GROUPE ATTIC (emplacement provisoire)|GROUPE ATTIC emblem (provisional placeholder)|Emblema de GROUPE ATTIC (provisional)
Aide|Help|Ayuda
Quelques repères pour mieux comprendre nos modalités d’accompagnement.|A few pointers to help you understand how we work.|Algunas pautas para comprender mejor nuestras modalidades de acompañamiento.
Quels sont les domaines d’intervention d’ATTIC SAS ?|What areas does ATTIC SAS work in?|¿En qué ámbitos trabaja ATTIC SAS?
Le cabinet intervient en conseil en gestion, ingénierie financière et ingénierie réglementaire. Le périmètre précis est défini en fonction de votre besoin.|The firm provides management consulting, financial engineering, and regulatory engineering. The precise scope is defined according to your needs.|La consultora ofrece asesoramiento de gestión, ingeniería financiera e ingeniería regulatoria. El alcance concreto se define según sus necesidades.
Comment se déroule une première demande ?|What happens after an initial request?|¿Qué ocurre tras una primera solicitud?
Un premier échange permet de comprendre le contexte. Si le besoin relève de nos compétences, une proposition précisant la démarche, le périmètre et les conditions peut être préparée.|An initial discussion helps us understand the context. If your needs match our expertise, we can prepare a proposal setting out the approach, scope, and terms.|Una primera conversación permite comprender el contexto. Si la necesidad se ajusta a nuestras competencias, podemos preparar una propuesta con el enfoque, el alcance y las condiciones.
Intervenez-vous en dehors du Sénégal ?|Do you work outside Senegal?|¿Trabajan fuera de Senegal?
Les projets situés dans les États membres de l’OHADA peuvent être étudiés. La faisabilité et les modalités d’intervention sont examinées au cas par cas.|Projects located in OHADA member states may be considered. Feasibility and working arrangements are assessed on a case-by-case basis.|Se pueden estudiar proyectos situados en Estados miembros de OHADA. La viabilidad y las modalidades de intervención se evalúan caso por caso.
Une demande sur le site constitue-t-elle un engagement ?|Does a request on the website constitute a commitment?|¿Una solicitud en el sitio web constituye un compromiso?
Non. Une demande d’information ne crée pas d’engagement. Une mission démarre uniquement après accord écrit sur ses conditions.|No. An information request creates no commitment. Work begins only after written agreement on its terms.|No. Una solicitud de información no crea ningún compromiso. La misión solo comienza tras un acuerdo escrito sobre sus condiciones.
Les contenus du site sont-ils un conseil juridique ou financier ?|Does the website content constitute legal or financial advice?|¿El contenido del sitio web constituye asesoramiento jurídico o financiero?
Non. Les contenus sont d’ordre général et ne remplacent pas une analyse individualisée ni l’avis d’un professionnel habilité.|No. The content is general and does not replace an individualized analysis or advice from a qualified professional.|No. El contenido es general y no sustituye un análisis individual ni el asesoramiento de un profesional habilitado.
Les offres ont-elles des tarifs fixes ?|Do services have fixed prices?|¿Los servicios tienen precios fijos?
Les honoraires sont établis selon la nature, le périmètre et les conditions de la mission, puis communiqués dans une proposition écrite.|Fees are determined by the nature, scope, and terms of the assignment, then set out in a written proposal.|Los honorarios se determinan según la naturaleza, el alcance y las condiciones de la misión, y se comunican en una propuesta escrita.
Carrières|Careers|Carreras
Construire des projets utiles, avec des compétences engagées.|Building meaningful projects with committed expertise.|Construir proyectos útiles con competencias comprometidas.
Vous souhaitez proposer votre profil au Groupe ATTIC ? Voici comment nous contacter et les informations utiles à partager.|Would you like to submit your profile to the ATTIC Group? Here's how to contact us and what information to share.|¿Desea presentar su perfil al Grupo ATTIC? Aquí encontrará cómo contactarnos y qué información compartir.
Candidature spontanée|Unsolicited application|Candidatura espontánea
Présentez votre expérience et vos domaines d’intérêt.|Tell us about your experience and areas of interest.|Presente su experiencia y áreas de interés.
Le site ne publie actuellement aucune offre d’emploi vérifiée. Si vous souhaitez nous transmettre une candidature spontanée, indiquez votre métier, votre expérience, votre disponibilité et le type de collaboration recherché.|The website currently has no verified job openings. If you would like to submit an unsolicited application, tell us your profession, experience, availability, and preferred type of collaboration.|Actualmente, el sitio no publica ofertas de empleo verificadas. Si desea presentar una candidatura espontánea, indique su profesión, experiencia, disponibilidad y el tipo de colaboración que busca.
N’envoyez que les informations nécessaires et évitez d’inclure des données sensibles. Le formulaire de contact est une maquette et ne transmet pas votre message.|Send only necessary information and avoid including sensitive data. The contact form is a mock-up and does not transmit your message.|Envíe únicamente la información necesaria y evite incluir datos sensibles. El formulario de contacto es una maqueta y no transmite su mensaje.
Avant de postuler|Before applying|Antes de postularse
À préparer|What to prepare|Qué preparar
Un CV à jour et adapté au rôle envisagé|An up-to-date CV suited to the role you have in mind|Un CV actualizado y adaptado al puesto deseado
Un court message expliquant votre intérêt|A short message explaining your interest|Un breve mensaje que explique su interés
Vos disponibilités et votre zone géographique|Your availability and location|Su disponibilidad y ubicación
Des références ou exemples de travaux pertinents, si approprié|References or relevant work samples, if appropriate|Referencias o ejemplos de trabajos pertinentes, si procede
Comment obtenir une réponse à votre demande.|How to get a response to your request.|Cómo obtener respuesta a su solicitud.
Retrouvez les réponses fréquentes, les informations sur les demandes et les limites des canaux disponibles sur cette version du site.|Find answers to common questions, information about requests, and the limitations of the channels available on this version of the website.|Encuentre respuestas a preguntas frecuentes, información sobre solicitudes y las limitaciones de los canales disponibles en esta versión del sitio.
1 · Consulter|1 · Browse|1 · Consultar
Consultez les réponses sur les expertises, le déroulement d’une demande, les offres et les contenus du site.|Find answers about our expertise, the request process, services, and website content.|Consulte respuestas sobre nuestras especialidades, el proceso de solicitud, los servicios y el contenido del sitio.
Accéder aux questions fréquentes|View frequently asked questions|Ver preguntas frecuentes
2 · Préparer|2 · Prepare|2 · Preparar
Décrire votre besoin|Describe your needs|Describir sus necesidades
Précisez le contexte, votre objectif, les délais importants et le type d’information dont vous avez besoin.|Describe the context, your objective, key deadlines, and the information you need.|Describa el contexto, su objetivo, los plazos importantes y el tipo de información que necesita.
Lire le guide de cadrage|Read the scoping guide|Leer la guía de encuadre
3 · Contacter|3 · Contact|3 · Contactar
Nous écrire|Write to us|Escríbanos
Consultez la page de contact pour les informations disponibles. Aucun numéro de téléphone ni adresse e-mail de service client n’a été confirmé pour ce site.|Visit the Contact page for available information. No customer service phone number or email address has been confirmed for this website.|Consulte la página de contacto para ver la información disponible. No se ha confirmado ningún teléfono ni correo electrónico de atención al cliente para este sitio.
Voir la page contact|View the Contact page|Ver la página de contacto
À savoir :|Please note:|A tener en cuenta:
le formulaire affiché est une démonstration et n’envoie ni ne stocke les informations saisies. N’y inscrivez pas de données confidentielles. Aucun délai de réponse ni assistance téléphonique n’est annoncé.|the form shown is a demo and does not send or store information entered. Do not enter confidential data. No response time or phone support is announced.|el formulario es una demostración y no envía ni almacena la información introducida. No incluya datos confidenciales. No se anuncia ningún plazo de respuesta ni asistencia telefónica.
Navigation|Navigation|Navegación
Plan du site.|Sitemap.|Mapa del sitio.
Accédez directement aux pages et ressources disponibles.|Go directly to available pages and resources.|Acceda directamente a las páginas y recursos disponibles.
Découvrir ATTIC|Discover ATTIC|Descubrir ATTIC
Expertises et offres|Expertise and services|Especialidades y servicios
Guides et assistance|Guides and support|Guías y asistencia
OHADA|OHADA|OHADA
Informations|Information|Información
Centre de ressources|Resource center|Centro de recursos
Des repères pour mieux préparer vos décisions.|Guidance to help you prepare for decisions.|Orientación para preparar mejor sus decisiones.
Des guides pratiques d’information générale pour structurer un besoin, préparer un projet et savoir quelles questions poser.|Practical general information guides to help structure a need, prepare a project, and identify the right questions.|Guías prácticas de información general para estructurar una necesidad, preparar un proyecto y saber qué preguntas plantear.
Repères généraux à visée informative. Ils ne constituent ni un conseil personnalisé ni une prestation confirmée d’ATTIC.|General guidance for informational purposes. It is neither personalized advice nor a confirmed ATTIC service.|Orientación general con fines informativos. No constituye asesoramiento personalizado ni un servicio confirmado de ATTIC.
Questions à vous poser|Questions to ask yourself|Preguntas que debe hacerse
Télécharger la check-list (.txt)|Download the checklist (.txt)|Descargar la lista de verificación (.txt)
Ces informations sont générales et ne remplacent pas la vérification des règles applicables dans votre situation, ni l’avis d’un professionnel qualifié.|This information is general and does not replace checking the rules applicable to your situation or consulting a qualified professional.|Esta información es general y no sustituye la verificación de las normas aplicables a su situación ni el asesoramiento de un profesional cualificado.
Retour aux guides|Back to guides|Volver a las guías
Des ressources sont informatives et ne remplacent pas un conseil professionnel adapté à votre situation.|These resources are informational and do not replace professional advice tailored to your situation.|Estos recursos son informativos y no sustituyen el asesoramiento profesional adaptado a su situación.
Lire le guide|Read the guide|Leer la guía
Photo d’illustration · Unsplash|Illustrative photo · Unsplash|Foto ilustrativa · Unsplash
Scène de travail professionnelle, image d’illustration|Professional work scene, illustrative image|Escena de trabajo profesional, imagen ilustrativa
Erreur 404|404 error|Error 404
Cette page n’existe pas.|This page does not exist.|Esta página no existe.
Le contenu recherché a peut-être été déplacé.|The content you are looking for may have moved.|Es posible que el contenido que busca se haya trasladado.
Revenir à l’accueil|Back to home|Volver al inicio
Votre vie privée|Your privacy|Su privacidad
Le site utilise des cookies techniques essentiels et des cookies de mesure d’audience anonymes.|This website uses essential technical cookies and anonymous audience measurement cookies.|Este sitio utiliza cookies técnicos esenciales y cookies anónimos de medición de audiencia.
Refuser la mesure d’audience|Reject audience measurement|Rechazar medición de audiencia
Accepter la mesure d’audience|Accept audience measurement|Aceptar medición de audiencia
En savoir plus|Learn more|Más información
Page · mesure indisponible|Page · measurement unavailable|Página · medición no disponible
`

for (const row of rows.trim().split('\n')) {
  const [source, en, es] = row.split('|')
  if (source && en && es) translations.set(source, { en, es })
}

const englishSourceRows = `
Coming soon, details to be confirmed|Bientôt disponible, détails à confirmer|Próximamente; detalles por confirmar
part of GROUPE ATTIC|Membre de GROUPE ATTIC|Parte de GROUPE ATTIC
The Group places the preservation of the African granary at the heart of its vision: protecting what nourishes, what builds and what is passed on.|Le Groupe place la préservation du grenier africain au cœur de sa vision : protéger ce qui nourrit, ce qui construit et ce qui se transmet.|El Grupo sitúa la preservación del granero africano en el centro de su visión: proteger lo que alimenta, lo que construye y lo que se transmite.
ATTIC SAS ELECTRONICS & COMMUNICATION gives priority to repairing, refurbishing and recycling equipment.|ATTIC SAS ELECTRONICS & COMMUNICATION privilégie la réparation, le reconditionnement et le recyclage des équipements.|ATTIC SAS ELECTRONICS & COMMUNICATION da prioridad a la reparación, reacondicionamiento y reciclaje de equipos.
ATTIC SAS LOGISTICS & DELIVERY gives priority to optimising rounds and reducing empty runs.|ATTIC SAS LOGISTICS & DELIVERY privilégie l’optimisation des tournées et la réduction des trajets à vide.|ATTIC SAS LOGISTICS & DELIVERY da prioridad a optimizar las rutas y reducir los trayectos en vacío.
ATTIC SAS CLEANING uses products that respect the environment and health, whenever possible.|ATTIC SAS CLEANING utilise, dans la mesure du possible, des produits respectueux de l’environnement et de la santé.|ATTIC SAS CLEANING utiliza, siempre que sea posible, productos respetuosos con el medio ambiente y la salud.
ATTIC SAS SPORTS ASSETS incorporates respect for training spaces, equipment and sites.|ATTIC SAS SPORTS ASSETS intègre le respect des espaces d’entraînement, des équipements et des sites.|ATTIC SAS SPORTS ASSETS incorpora el respeto por los espacios de entrenamiento, los equipos y las instalaciones.
Legal Notice|Mentions légales|Aviso legal
Intellectual Property|Propriété intellectuelle|Propiedad intelectual
Terms of Use|Conditions d’utilisation|Condiciones de uso
Privacy Policy|Politique de confidentialité|Política de privacidad
Cookie Policy|Politique relative aux cookies|Política de cookies
Environmental and Ecological Policy|Politique environnementale et écologique|Política medioambiental y ecológica
Last updated:|Dernière mise à jour :|Última actualización:
`

for (const row of englishSourceRows.trim().split('\n')) {
  const [source, fr, es] = row.split('|')
  if (source && fr && es) englishSourceTranslations.set(source, { fr, es })
}

export function translate(source: string, locale: Locale): string {
  const englishSource = englishSourceTranslations.get(source)
  if (locale === 'fr') return englishSource?.fr ?? source
  if (englishSource) return locale === 'en' ? source : englishSource.es
  return translations.get(source)?.[locale] ?? source
}
const additionalRows = `
Faire grandir les projets. Éclairer les décisions.|Growing projects. Guiding decisions.|Impulsar proyectos. Orientar decisiones.
ATTIC — SAS À CAPITAL VARIABLE|ATTIC — SAS WITH VARIABLE CAPITAL|ATTIC — SAS DE CAPITAL VARIABLE
CABINET DE CONSEIL EN GESTION, INGÉNIERIE FINANCIÈRE ET RÉGLEMENTAIRE|MANAGEMENT CONSULTING, FINANCIAL AND REGULATORY ENGINEERING|CONSULTORÍA DE GESTIÓN, INGENIERÍA FINANCIERA Y REGULATORIA
Vivier de compétences et de stratégies|A pool of expertise and strategies|Una reserva de competencias y estrategias
Parlons de votre projet|Let's discuss your project|Hablemos de su proyecto
Explorer nos expertises|Explore our expertise|Explore nuestras especialidades
Emblème ATTIC : un grenier africain sur pilotis|ATTIC emblem: an African granary on stilts|Emblema de ATTIC: un granero africano sobre pilotes
Professionnels réunis autour d’un projet — photo d’illustration|Professionals gathered around a project — illustrative photo|Profesionales reunidos en torno a un proyecto — foto ilustrativa
Une approche transversale|A cross-disciplinary approach|Un enfoque transversal
Voir comment nous travaillons|See how we work|Conozca nuestra forma de trabajar
Conseil en gestion|Management consulting|Consultoría de gestión
Donner aux dirigeants des repères solides pour piloter leur organisation.|Give leaders solid reference points to manage their organization.|Proporcionar a los directivos referencias sólidas para gestionar su organización.
Nous aidons les équipes dirigeantes à clarifier leurs priorités, structurer leur organisation et faire évoluer leurs pratiques de pilotage.|We help leadership teams clarify their priorities, structure their organization, and improve their management practices.|Ayudamos a los equipos directivos a aclarar sus prioridades, estructurar su organización y mejorar sus prácticas de gestión.
Diagnostic organisationnel et opérationnel|Organizational and operational assessment|Diagnóstico organizativo y operativo
Objectifs et indicateurs de pilotage|Management objectives and indicators|Objetivos e indicadores de gestión
Plan d’action priorisé|Prioritized action plan|Plan de acción priorizado
Équipe travaillant ensemble autour d’un projet — image d’illustration|Team working together on a project — illustrative image|Equipo trabajando en un proyecto — imagen ilustrativa
Dirigeants qui souhaitent clarifier les priorités|Leaders seeking to clarify priorities|Directivos que desean aclarar prioridades
Organisations qui font évoluer leur fonctionnement|Organizations changing how they operate|Organizaciones que están transformando su funcionamiento
Équipes qui veulent améliorer leur suivi des résultats|Teams looking to improve performance tracking|Equipos que desean mejorar el seguimiento de resultados
Clarifier la stratégie et les objectifs|Clarify strategy and objectives|Aclarar la estrategia y los objetivos
Cartographier les activités et responsabilités|Map activities and responsibilities|Mapear las actividades y responsabilidades
Analyser les pratiques de gestion et de pilotage|Analyze management and oversight practices|Analizar las prácticas de gestión y control
Définir des indicateurs de suivi et des plans d’action|Define monitoring indicators and action plans|Definir indicadores de seguimiento y planes de acción
Quel problème prioritaire devons-nous résoudre ?|What is the priority problem to solve?|¿Qué problema prioritario debemos resolver?
Quelles données décrivent la situation actuelle ?|What data describes the current situation?|¿Qué datos describen la situación actual?
Qui doit participer aux décisions et à leur mise en œuvre ?|Who needs to take part in decisions and implementation?|¿Quién debe participar en las decisiones y su implementación?
Ingénierie financière|Financial engineering|Ingeniería financiera
Éclairer les choix financiers et organiser les projets de développement.|Inform financial choices and organize development projects.|Orientar las decisiones financieras y organizar proyectos de desarrollo.
Nous accompagnons la préparation et l’analyse de projets afin d’en rendre les hypothèses, les besoins et les options de financement plus lisibles.|We support project preparation and analysis, making assumptions, needs, and financing options easier to understand.|Acompañamos la preparación y el análisis de proyectos para hacer más comprensibles sus hipótesis, necesidades y opciones de financiación.
Modélisation et analyse d’hypothèses|Modeling and analysis of assumptions|Modelización y análisis de hipótesis
Étude de besoins de financement|Financing needs assessment|Estudio de necesidades de financiación
Préparation de dossiers de décision|Preparation of decision materials|Preparación de documentación para la toma de decisiones
Professionnels examinant des documents de planification — image d’illustration|Professionals reviewing planning documents — illustrative image|Profesionales revisando documentos de planificación — imagen ilustrativa
Entrepreneurs préparant une décision d’investissement|Entrepreneurs preparing an investment decision|Emprendedores que preparan una decisión de inversión
Organisations qui souhaitent mieux prévoir leur trésorerie|Organizations seeking better cash-flow forecasts|Organizaciones que desean prever mejor su tesorería
Porteurs de projet qui structurent un dossier de financement|Project leaders preparing a financing proposal|Promotores de proyectos que preparan una propuesta de financiación
Analyser les hypothèses, coûts et besoins de trésorerie|Analyze assumptions, costs, and cash-flow needs|Analizar hipótesis, costes y necesidades de tesorería
Construire des scénarios prévisionnels|Build forecast scenarios|Crear escenarios de previsión
Évaluer les sensibilités et principaux risques|Assess sensitivities and key risks|Evaluar sensibilidades y riesgos principales
Organiser les informations nécessaires aux échanges avec des financeurs|Organize information needed for discussions with funders|Organizar la información necesaria para dialogar con financiadores
Les hypothèses sont-elles traçables et réalistes ?|Are the assumptions traceable and realistic?|¿Las hipótesis son verificables y realistas?
Quel est le besoin de financement et à quel moment ?|What financing is needed, and when?|¿Qué financiación se necesita y cuándo?
Que se passe-t-il si les revenus, coûts ou délais varient ?|What happens if revenues, costs, or timelines change?|¿Qué ocurre si cambian los ingresos, los costes o los plazos?
Ingénierie réglementaire|Regulatory engineering|Ingeniería regulatoria
Structurer les projets et leurs documents dans leur environnement réglementaire.|Structure projects and their documents within their regulatory context.|Estructurar proyectos y su documentación en su entorno regulatorio.
Nous apportons un appui à la structuration réglementaire des projets et à la compréhension des enjeux liés à leur mise en œuvre, en tenant compte du cadre applicable.|We support the regulatory structuring of projects and help clarify implementation issues, taking the applicable framework into account.|Apoyamos la estructuración regulatoria de proyectos y ayudamos a comprender los aspectos relacionados con su ejecución, teniendo en cuenta el marco aplicable.
Cartographie des enjeux et parties prenantes|Mapping of issues and stakeholders|Mapa de cuestiones y partes interesadas
Appui à la structuration des projets|Support for project structuring|Apoyo a la estructuración de proyectos
Coordination avec les conseils habilités|Coordination with qualified advisers|Coordinación con asesores habilitados
Équipe préparant un plan de travail — image d’illustration|Team preparing a work plan — illustrative image|Equipo preparando un plan de trabajo — imagen ilustrativa
Organisations qui préparent une évolution ou un partenariat|Organizations preparing a change or partnership|Organizaciones que preparan un cambio o una colaboración
Porteurs de projets confrontés à plusieurs exigences|Project leaders facing multiple requirements|Promotores de proyectos que afrontan varios requisitos
Dirigeants qui souhaitent clarifier les rôles et les documents à prévoir|Leaders seeking clarity on roles and required documents|Directivos que desean aclarar funciones y documentos necesarios
Identifier les enjeux réglementaires liés au projet|Identify regulatory issues related to the project|Identificar las cuestiones regulatorias relacionadas con el proyecto
Clarifier les parties prenantes et responsabilités|Clarify stakeholders and responsibilities|Aclarar las partes interesadas y sus responsabilidades
Préparer les questions et documents utiles à la décision|Prepare questions and documents needed for decision-making|Preparar preguntas y documentos útiles para decidir
Coordonner les échanges avec un professionnel du droit habilité|Coordinate discussions with a qualified legal professional|Coordinar las consultas con un profesional del derecho habilitado
Quelle juridiction et quels textes sont applicables ?|Which jurisdiction and legal texts apply?|¿Qué jurisdicción y qué textos se aplican?
Quelles autorisations ou formalités doivent être vérifiées ?|Which permits or formalities need to be checked?|¿Qué autorizaciones o trámites deben comprobarse?
Un avis ou une représentation juridique réglementée est-il nécessaire ?|Is regulated legal advice or representation required?|¿Se requiere asesoramiento o representación jurídica regulada?
Coaching|Coaching|Coaching
Un espace de travail pour les dirigeants et les équipes qui souhaitent avancer avec davantage de clarté.|A space for leaders and teams who want to move forward with greater clarity.|Un espacio de trabajo para directivos y equipos que desean avanzar con mayor claridad.
Les séances sont définies selon vos objectifs : prise de recul, préparation d’une décision, cohésion d’équipe ou mise en œuvre d’un plan d’action.|Sessions are shaped around your goals: gaining perspective, preparing a decision, building team cohesion, or implementing an action plan.|Las sesiones se definen según sus objetivos: tomar perspectiva, preparar una decisión, cohesionar el equipo o implementar un plan de acción.
Formation|Training|Formación
Des formats pratiques pour renforcer les compétences en gestion, finance et environnement OHADA.|Practical formats to strengthen skills in management, finance, and the OHADA framework.|Formatos prácticos para reforzar competencias en gestión, finanzas y el marco OHADA.
Le contenu, le niveau et le format sont cadrés avec votre organisation afin de répondre à un besoin concret de montée en compétences.|The content, level, and format are agreed with your organization to address a specific skills-development need.|El contenido, el nivel y el formato se acuerdan con su organización para responder a una necesidad concreta de desarrollo de competencias.
Échange & cadrage|Discussion & scoping|Conversación y encuadre
Nous écoutons votre besoin, votre contexte et les résultats attendus.|We listen to your needs, context, and expected outcomes.|Escuchamos sus necesidades, contexto y resultados esperados.
Nous analysons les enjeux et les informations utiles à la décision.|We analyze the issues and information needed for decision-making.|Analizamos las cuestiones y la información útil para tomar decisiones.
Nous présentons une démarche, un périmètre et des livrables adaptés.|We present an approach, scope, and deliverables tailored to your needs.|Presentamos un enfoque, un alcance y unos resultados adaptados.
Après accord écrit, nous travaillons avec vos équipes selon le cadre retenu.|After written agreement, we work with your teams within the agreed framework.|Tras el acuerdo por escrito, trabajamos con sus equipos según el marco acordado.
Bilan & suite|Review & next steps|Evaluación y próximos pasos
Nous faisons le point sur les avancées et les prochaines étapes possibles.|We review progress and possible next steps.|Revisamos los avances y los posibles próximos pasos.
Grenier illustrant {count} étape(s) explorée(s) sur {total}|Granary illustrating {count} explored stage(s) out of {total}|Granero que ilustra {count} etapa(s) explorada(s) de {total}
Étapes du cycle d’accompagnement|Stages in the support cycle|Etapas del ciclo de acompañamiento
Étape|Stage|Etapa
Faire grandir les projets.|Grow projects.|Impulsar proyectos.
Éclairer les décisions.|Guide decisions.|Orientar decisiones.
À propos|About|Acerca de
Filiales|Subsidiaries|Filiales
Nos filiales|Our subsidiaries|Nuestras filiales
Accueillir les talents|Welcome talent|Incorporar talento
Nous rejoindre|Join us|Únase a nosotros
Échangeons|Let's talk|Hablemos
Qui sommes-nous ?|Who are we?|¿Quiénes somos?
Plan du site|Sitemap|Mapa del sitio
Informations légales|Legal information|Información legal
Confidentialité|Privacy|Privacidad
Information sur les cookies|Cookie information|Información sobre cookies
Groupe ATTIC — accueil|ATTIC Group — home|Grupo ATTIC — inicio
Choisir la langue|Choose language|Elegir idioma
Anglais|English|Inglés
Espagnol|Spanish|Español
Échanger avec notre équipe|Talk to our team|Hable con nuestro equipo
L’étape|Stage|Etapa
Étape 1 sur 5|Stage 1 of 5|Etapa 1 de 5
Étape 2 sur 5|Stage 2 of 5|Etapa 2 de 5
Étape 3 sur 5|Stage 3 of 5|Etapa 3 de 5
Étape 4 sur 5|Stage 4 of 5|Etapa 4 de 5
Étape 5 sur 5|Stage 5 of 5|Etapa 5 de 5
Nos repères|Our principles|Nuestros principios
Qui sommes-nous ?|Who are we?|¿Quiénes somos?
Nous rejoindre|Join us|Únase a nosotros
Plan du site|Sitemap|Mapa del sitio
Informations|Information|Información
Navigation principale|Main navigation|Navegación principal
Ce que recouvre cette expertise|What this expertise covers|Qué abarca esta especialidad
Un accompagnement cadré autour de votre situation.|Support tailored to your situation.|Un acompañamiento adaptado a su situación.
Les sujets ci-dessous sont des exemples de travaux possibles. Le périmètre, les livrables et les responsabilités d’ATTIC doivent être confirmés dans la proposition propre à chaque mission.|The topics below are examples of possible work. ATTIC's scope, deliverables, and responsibilities must be confirmed in the proposal for each assignment.|Los temas siguientes son ejemplos de posibles trabajos. El alcance, los resultados y las responsabilidades de ATTIC deben confirmarse en la propuesta de cada misión.
Situations concernées|Relevant situations|Situaciones pertinentes
À qui cette expertise peut-elle être utile ?|Who can benefit from this expertise?|¿A quién puede resultar útil esta especialidad?
Exemples de sujets|Example topics|Ejemplos de temas
Le travail peut porter sur :|The work may cover:|El trabajo puede abarcar:
Livrables possibles|Possible deliverables|Resultados posibles
Un résultat défini au cadrage|An outcome defined at the outset|Un resultado definido al inicio
La nature des documents remis dépend du mandat accepté et des informations disponibles.|The documents provided depend on the accepted mandate and the information available.|Los documentos entregados dependen del mandato aceptado y de la información disponible.
Questions de préparation|Preparation questions|Preguntas de preparación
Les questions utiles avant de démarrer.|Useful questions before getting started.|Preguntas útiles antes de empezar.
Prochaine étape|Next step|Próximo paso
Un projet d’investissement implique des choix de stratégie, de financement, d’organisation et de cadre juridique. ATTIC SAS peut vous aider à organiser ces questions et à préparer les décisions, dans le périmètre convenu avec vous.|An investment project involves choices about strategy, financing, organization, and legal frameworks. ATTIC SAS can help organize these questions and prepare decisions within the scope agreed with you.|Un proyecto de inversión implica decisiones sobre estrategia, financiación, organización y marco jurídico. ATTIC SAS puede ayudarle a organizar estas cuestiones y preparar decisiones dentro del alcance acordado.
Clarifier les objectifs et les hypothèses|Clarify objectives and assumptions|Aclarar objetivos e hipótesis
Identifier les informations et interlocuteurs à réunir|Identify the information and contacts to bring together|Identificar la información y los interlocutores necesarios
Organiser les étapes d’analyse et de décision|Organize the analysis and decision-making stages|Organizar las etapas de análisis y toma de decisiones
La faisabilité, les rendements et les financements ne sont jamais garantis ; ils doivent être étudiés au regard de chaque situation.|Feasibility, returns, and financing are never guaranteed; they must be assessed for each situation.|La viabilidad, la rentabilidad y la financiación nunca están garantizadas; deben estudiarse en cada situación.
Première étape|First step|Primer paso
Présentez-nous le projet et les questions auxquelles vous souhaitez répondre.|Tell us about the project and the questions you want answered.|Cuéntenos el proyecto y las preguntas que desea responder.
Pour qui ?|Who is it for?|¿Para quién?
Comprend|Includes|Incluye
Livrables|Deliverables|Resultados
Durée :|Duration:|Duración:
Tarif :|Rate:|Tarifa:
Informations|Information|Información
Retour aux documents juridiques|Back to legal documents|Volver a los documentos jurídicos
Les filiales seront mises à disposition|Subsidiaries will be made available|Las filiales estarán disponibles
Un symbole de préservation et de transmission|A symbol of preservation and continuity|Un símbolo de preservación y transmisión
Un repère visuel pour une ambition tournée vers la structuration et la continuité.|A visual reference for an ambition focused on structure and continuity.|Una referencia visual para una ambición centrada en la estructura y la continuidad.
Une politique pour GROUPE ATTIC et ATTIC SAS.|A policy for GROUPE ATTIC and ATTIC SAS.|Una política para GROUPE ATTIC y ATTIC SAS.
Des compétences au service des projets qui comptent.|Expertise for projects that matter.|Competencias al servicio de proyectos importantes.
Le grenier africain qui inspire notre emblème évoque la préservation des ressources et la transmission des savoirs. Cette image guide notre manière d’aborder les projets : comprendre ce qui existe, identifier ce qui peut être renforcé et bâtir des choix durables.|The African granary that inspires our emblem evokes the preservation of resources and the passing on of knowledge. It guides how we approach projects: understand what exists, identify what can be strengthened, and build sustainable choices.|El granero africano que inspira nuestro emblema evoca la preservación de los recursos y la transmisión del conocimiento. Esta imagen guía nuestro enfoque de los proyectos: comprender lo que existe, identificar lo que puede reforzarse y construir opciones sostenibles.
Nous intervenons en appui des décideurs, des entreprises et des porteurs de projets, dans le respect du cadre et du périmètre définis ensemble.|We support decision-makers, businesses, and project leaders within the framework and scope agreed together.|Apoyamos a responsables de decisiones, empresas y promotores de proyectos dentro del marco y el alcance acordados.
Une méthode structurée, construite avec vous.|A structured approach, built with you.|Un método estructurado, creado con usted.
Chaque mission est adaptée au contexte, aux objectifs et aux ressources disponibles.|Each assignment is tailored to the context, objectives, and available resources.|Cada misión se adapta al contexto, los objetivos y los recursos disponibles.
Le cycle d’accompagnement|The support cycle|El ciclo de acompañamiento
Un projet se construit étape par étape.|A project is built step by step.|Un proyecto se construye paso a paso.
Sélectionnez une étape pour explorer le parcours. La réserve qui inspire le grenier ATTIC se remplit progressivement.|Select a stage to explore the journey. The storehouse that inspires the ATTIC granary fills progressively.|Seleccione una etapa para explorar el recorrido. El granero que inspira el emblema de ATTIC se llena progresivamente.
Un cadre clair|A clear framework|Un marco claro
Des attentes et des livrables convenus à l’avance.|Agreed expectations and deliverables.|Expectativas y resultados acordados de antemano.
Avant le démarrage, nous précisons le périmètre, les interlocuteurs, les conditions d’intervention et les livrables dans une proposition écrite. Toute mission débute après validation de ce cadre.|Before work begins, we set out the scope, contacts, terms of engagement, and deliverables in a written proposal. Every assignment starts once this framework is approved.|Antes de empezar, definimos el alcance, los interlocutores, las condiciones de intervención y los resultados en una propuesta escrita. Cada misión comienza una vez aprobado este marco.
Ce que nous cherchons à apporter|What we aim to provide|Lo que buscamos aportar
Une lecture partagée de la situation, des options explicites et des prochaines étapes réalistes.|A shared understanding of the situation, clear options, and realistic next steps.|Una comprensión compartida de la situación, opciones claras y próximos pasos realistas.
Secteurs & OHADA|Sectors & OHADA|Sectores y OHADA
Une lecture des enjeux à l’échelle de votre environnement.|A view of the issues across your operating environment.|Una visión de los retos en su entorno.
Nous accompagnons les organisations et porteurs de projets dans leur contexte économique et réglementaire, notamment dans l’espace OHADA.|We support organizations and project leaders in their economic and regulatory contexts, including within the OHADA region.|Acompañamos a organizaciones y promotores de proyectos en su contexto económico y regulatorio, especialmente en el espacio OHADA.
Nos terrains d’intervention|Our areas of work|Nuestros ámbitos de intervención
Des enjeux transversaux, au plus près des réalités du terrain.|Cross-disciplinary issues, grounded in local realities.|Retos transversales, cerca de las realidades locales.
Entreprises et organisations|Businesses and organizations|Empresas y organizaciones
Investissement et développement de projets|Investment and project development|Inversión y desarrollo de proyectos
Structuration et gouvernance|Structuring and governance|Estructuración y gobernanza
Gestion et pilotage|Management and oversight|Gestión y control
Un accompagnement défini selon la maturité de votre organisation, les objectifs poursuivis et les exigences de votre secteur.|Support defined according to your organization's maturity, objectives, and sector requirements.|Acompañamiento definido según la madurez de su organización, sus objetivos y las exigencias de su sector.
Parler de votre contexte|Discuss your context|Hablar de su contexto
Secteurs & OHADA|Sectors & OHADA|Sectores y OHADA
Trouver les Actes uniformes applicables.|Find the applicable Uniform Acts.|Encontrar los Actos Uniformes aplicables.
Un point de départ pour rechercher les textes officiels et préparer les vérifications propres à votre projet.|A starting point for finding official texts and preparing checks specific to your project.|Un punto de partida para buscar los textos oficiales y preparar las comprobaciones específicas de su proyecto.
Nos offres|Our services|Nuestros servicios
Une proposition adaptée à votre besoin réel.|A proposal tailored to your actual needs.|Una propuesta adaptada a sus necesidades reales.
Nous ne publions pas de forfaits ou de tarifs génériques : le périmètre et les honoraires sont précisés dans une proposition écrite après échange.|We do not publish generic packages or rates: the scope and fees are set out in a written proposal after discussion.|No publicamos paquetes ni tarifas genéricos: el alcance y los honorarios se detallan en una propuesta escrita tras conversar.
Diagnostic & cadrage|Diagnostic & scoping|Diagnóstico y encuadre
Comprendre la situation, les objectifs, les contraintes et les premières options.|Understand the situation, objectives, constraints, and initial options.|Comprender la situación, los objetivos, las limitaciones y las primeras opciones.
Mission de conseil|Consulting assignment|Misión de consultoría
Mobiliser une ou plusieurs expertises sur un périmètre et des livrables convenus.|Bring one or more areas of expertise to bear within an agreed scope and deliverables.|Movilizar una o varias especialidades dentro de un alcance y unos resultados acordados.
Accompagnement dans la durée|Ongoing support|Acompañamiento continuo
Soutenir la mise en œuvre, les arbitrages et le suivi des prochaines étapes.|Support implementation, decision-making, and follow-up on next steps.|Apoyar la implementación, la toma de decisiones y el seguimiento de los próximos pasos.
Proposition sur mesure|Tailored proposal|Propuesta a medida
Échanger sur votre projet|Discuss your project|Hablar de su proyecto
Nos forfaits|Our packages|Nuestros paquetes
Des accompagnements structurés.|Structured support.|Acompañamiento estructurado.
Diaspora|Diaspora|Diáspora
Préparer un projet d’investissement avec méthode.|Prepare an investment project methodically.|Preparar un proyecto de inversión con método.
Nous pouvons aider à clarifier les objectifs, organiser les premières analyses et identifier les questions à traiter avant de décider. Les services et le périmètre sont définis au cas par cas.|We can help clarify objectives, organize initial analyses, and identify questions to address before making a decision. Services and scope are defined on a case-by-case basis.|Podemos ayudar a aclarar objetivos, organizar los análisis iniciales e identificar las cuestiones que deben abordarse antes de decidir. Los servicios y el alcance se definen caso por caso.
Développement des compétences|Skills development|Desarrollo de competencias
Coaching & formation|Coaching & training|Coaching y formación
Des formats ciblés, construits à partir des besoins des dirigeants et des équipes.|Focused formats designed around the needs of leaders and teams.|Formatos específicos diseñados a partir de las necesidades de los directivos y los equipos.
Comment ça fonctionne|How it works|Cómo funciona
Un processus simple et transparent.|A simple and transparent process.|Un proceso sencillo y transparente.
Échange initial|Initial discussion|Conversación inicial
Analyse du besoin|Needs analysis|Análisis de necesidades
Proposition écrite|Written proposal|Propuesta escrita
Accord avant mission|Agreement before work begins|Acuerdo antes de iniciar la misión
Une demande d’information n’engage ni le client ni ATTIC SAS. Toute prestation fait l’objet d’un périmètre, de conditions et d’honoraires validés par écrit avant son démarrage.|An information request does not bind the client or ATTIC SAS. Every service is subject to a scope, terms, and fees approved in writing before work begins.|Una solicitud de información no compromete al cliente ni a ATTIC SAS. Todo servicio requiere la aprobación por escrito del alcance, las condiciones y los honorarios antes de comenzar.
Quel est le bon point de départ ?|Where is the best place to start?|¿Por dónde conviene empezar?
Répondez à trois questions pour repérer une expertise et une ressource à explorer. Cet outil ne choisit pas un forfait et ne calcule aucun tarif.|Answer three questions to identify an area of expertise and a resource to explore. This tool does not select a package or calculate a price.|Responda a tres preguntas para identificar una especialidad y un recurso que explorar. Esta herramienta no elige un paquete ni calcula precios.
Parcours de préparation|Preparation pathway|Recorrido de preparación
Préparer un diagnostic, étape par étape.|Prepare for a diagnostic, step by step.|Preparar un diagnóstico, paso a paso.
Quelques questions pour organiser votre réflexion et repérer les informations utiles avant un premier échange.|A few questions to organize your thinking and identify useful information before an initial discussion.|Algunas preguntas para organizar sus ideas e identificar información útil antes de una primera conversación.
Ce parcours ne réalise pas un diagnostic professionnel et ne transmet aucune réponse. Vos choix restent dans cette page et sont effacés lorsque vous la quittez.|This tool does not perform a professional diagnostic or transmit any responses. Your selections stay on this page and are cleared when you leave.|Esta herramienta no realiza un diagnóstico profesional ni transmite respuestas. Sus selecciones permanecen en esta página y se borran al salir.
Ne saisissez aucune information personnelle, confidentielle ou financière dans cet outil.|Do not enter personal, confidential, or financial information in this tool.|No introduzca información personal, confidencial o financiera en esta herramienta.
Quel sujet souhaitez-vous éclaircir ?|What would you like to clarify?|¿Qué tema desea aclarar?
Quelle est votre priorité immédiate ?|What is your immediate priority?|¿Cuál es su prioridad inmediata?
Quel est votre horizon de travail ?|What is your timeframe?|¿Cuál es su horizonte de trabajo?
Les candidatures et demandes de partenariat ne sont pas encore collectées par ce site. Utilisez la page Contact pour connaître l’état de configuration du formulaire.|This website does not yet collect applications or partnership requests. Visit the Contact page to check the form's status.|Este sitio todavía no recibe candidaturas ni solicitudes de colaboración. Consulte la página de contacto para conocer el estado del formulario.
Gestion|Management|Gestión
Préparer un diagnostic de gestion|Preparing a management assessment|Preparar un diagnóstico de gestión
Définir une question utile, réunir les bonnes informations et transformer le constat en actions.|Define a useful question, gather the right information, and turn findings into action.|Definir una pregunta útil, reunir la información adecuada y convertir los hallazgos en acciones.
Préparer l’analyse financière d’un projet|Preparing a project's financial analysis|Preparar el análisis financiero de un proyecto
Structurer les hypothèses, les besoins de trésorerie et les scénarios avant une décision.|Structure assumptions, cash-flow needs, and scenarios before making a decision.|Estructurar hipótesis, necesidades de tesorería y escenarios antes de decidir.
Comprendre les premiers repères du droit OHADA|Understanding the basics of OHADA law|Comprender las primeras referencias del derecho OHADA
Identifier les règles communes, les questions locales et les sources à vérifier pour un projet.|Identify common rules, local questions, and sources to check for a project.|Identificar las normas comunes, las cuestiones locales y las fuentes que deben verificarse para un proyecto.
Bien cadrer une mission de conseil|Scoping a consulting assignment|Definir bien el alcance de una misión de consultoría
Savoir quoi demander et quoi vérifier dans une proposition d’accompagnement.|Know what to ask for and check in a support proposal.|Saber qué solicitar y qué comprobar en una propuesta de acompañamiento.
Préparer un projet d’investissement depuis la diaspora|Preparing an investment project from the diaspora|Preparar un proyecto de inversión desde la diáspora
Organiser les informations et les vérifications avant de transférer des fonds ou de s’engager.|Organize information and checks before transferring funds or making a commitment.|Organizar la información y las verificaciones antes de transferir fondos o comprometerse.
Consulter les Actes uniformes sur le site officiel de l’OHADA|View the Uniform Acts on the official OHADA website|Consultar los Actos Uniformes en el sitio oficial de OHADA
Repères informatifs uniquement. À adapter à votre situation.|Informational guidance only. Adapt it to your situation.|Orientación meramente informativa. Adáptela a su situación.
Ces ressources sont informatives et ne remplacent pas un conseil professionnel adapté à votre situation. Les photos sont illustratives et ne représentent pas nécessairement les équipes ou les locaux d’ATTIC.|These resources are informational and do not replace professional advice tailored to your situation. Photos are illustrative and may not depict ATTIC staff or premises.|Estos recursos son informativos y no sustituyen el asesoramiento profesional adaptado a su situación. Las fotos son ilustrativas y no necesariamente muestran al personal o las instalaciones de ATTIC.
Scène de travail professionnelle, image d’illustration|Professional work scene, illustrative image|Escena de trabajo profesional, imagen ilustrativa
1. Formuler le sujet|1. Define the issue|1. Definir el tema
Décrivez le problème observable plutôt qu’une solution déjà choisie. Précisez depuis quand il existe, les activités concernées et les décisions que vous devrez prendre.|Describe the observable problem rather than a solution already chosen. Say when it began, which activities are affected, and what decisions you need to make.|Describa el problema observable en lugar de una solución ya elegida. Indique desde cuándo existe, qué actividades afecta y qué decisiones deberá tomar.
2. Comprendre le fonctionnement|2. Understand how things work|2. Comprender el funcionamiento
Une analyse de gestion peut examiner les objectifs, les responsabilités, les circuits de décision, les processus, les ressources et les indicateurs existants. La profondeur de l’analyse dépend du mandat et de l’accès aux informations.|A management review may examine objectives, responsibilities, decision-making pathways, processes, resources, and existing indicators. Its depth depends on the mandate and access to information.|Un análisis de gestión puede examinar objetivos, responsabilidades, circuitos de decisión, procesos, recursos e indicadores existentes. Su profundidad depende del mandato y del acceso a la información.
3. Rassembler les éléments|3. Gather the information|3. Reunir la información
Préparez les organigrammes disponibles, les plans d’activité, les budgets, les rapports de suivi, les procédures pertinentes et les retours des équipes. Ne transmettez que les données nécessaires et autorisées.|Prepare available organization charts, activity plans, budgets, monitoring reports, relevant procedures, and team feedback. Share only information that is necessary and authorized.|Prepare los organigramas disponibles, planes de actividad, presupuestos, informes de seguimiento, procedimientos pertinentes y comentarios de los equipos. Comparta únicamente los datos necesarios y autorizados.
4. Passer du constat à l’action|4. Turn findings into action|4. Convertir los hallazgos en acciones
Classez les constats selon leur impact et leur urgence. Pour chaque action proposée, définissez un responsable, un délai, une ressource nécessaire et un indicateur de suivi.|Prioritize findings by impact and urgency. For each proposed action, identify an owner, deadline, required resources, and a monitoring indicator.|Priorice los hallazgos según su impacto y urgencia. Para cada acción propuesta, defina una persona responsable, un plazo, los recursos necesarios y un indicador de seguimiento.
Quel résultat concret souhaitez-vous obtenir ?|What concrete outcome do you want to achieve?|¿Qué resultado concreto desea obtener?
Qui est propriétaire des données et peut autoriser leur partage ?|Who owns the data and can authorize sharing it?|¿Quién es titular de los datos y puede autorizar su divulgación?
Quelles décisions dépendront des conclusions ?|Which decisions will depend on the findings?|¿Qué decisiones dependerán de las conclusiones?
Comment les actions seront-elles suivies ?|How will the actions be monitored?|¿Cómo se hará el seguimiento de las acciones?
Finance|Finance|Finanzas
Préparer l’analyse financière d’un projet|Preparing a project's financial analysis|Preparar el análisis financiero de un proyecto
Structurer les hypothèses, les besoins de trésorerie et les scénarios avant une décision.|Structure assumptions, cash-flow needs, and scenarios before making a decision.|Estructurar hipótesis, necesidades de tesorería y escenarios antes de decidir.
1. Décrire le projet|1. Describe the project|1. Describir el proyecto
Précisez le produit ou service, les bénéficiaires, le calendrier, les capacités nécessaires, les partenaires et les conditions préalables. Séparez les faits observés des hypothèses à valider.|Describe the product or service, beneficiaries, schedule, required capacity, partners, and prerequisites. Separate observed facts from assumptions to validate.|Describa el producto o servicio, los beneficiarios, el calendario, las capacidades necesarias, los socios y los requisitos previos. Separe los hechos observados de las hipótesis que deben validarse.
2. Chiffrer les besoins|2. Quantify requirements|2. Cuantificar las necesidades
Répertoriez les investissements, les coûts de lancement, les dépenses d’exploitation, les délais de paiement et les éventuels besoins de fonds de roulement. Notez la source et la date de chaque chiffre.|List investments, start-up costs, operating expenses, payment terms, and any working-capital needs. Record the source and date for every figure.|Enumere las inversiones, los costes iniciales, los gastos operativos, los plazos de pago y las posibles necesidades de capital circulante. Anote la fuente y la fecha de cada cifra.
3. Tester plusieurs scénarios|3. Test several scenarios|3. Probar varios escenarios
Construisez une situation centrale et des variantes prudentes. Faites varier les hypothèses les plus sensibles, par exemple le volume d’activité, le prix, les délais de démarrage ou le coût d’approvisionnement.|Build a base case and cautious alternatives. Vary the most sensitive assumptions, such as activity volume, price, start-up timing, or supply costs.|Construya un escenario central y alternativas prudentes. Varíe las hipótesis más sensibles, como el volumen de actividad, el precio, los plazos de inicio o los costes de suministro.
4. Préparer l’échange de financement|4. Prepare for financing discussions|4. Preparar la conversación de financiación
Un dossier compréhensible expose le besoin, l’utilisation prévue des fonds, la capacité de remboursement si elle est pertinente, les risques et les éléments qui restent incertains. Les critères et documents demandés diffèrent selon les financeurs.|A clear proposal explains the need, intended use of funds, repayment capacity where relevant, risks, and remaining uncertainties. Requirements and documents vary by funder.|Una propuesta clara expone la necesidad, el uso previsto de los fondos, la capacidad de reembolso cuando proceda, los riesgos y las incertidumbres pendientes. Los requisitos y documentos varían según el financiador.
Les hypothèses sont-elles traçables ?|Can the assumptions be traced to their sources?|¿Se pueden rastrear las hipótesis hasta sus fuentes?
Le calendrier des encaissements et décaissements est-il réaliste ?|Is the cash-in and cash-out schedule realistic?|¿Es realista el calendario de cobros y pagos?
Quel est le scénario prudent ?|What is the cautious scenario?|¿Cuál es el escenario prudente?
Quelles conditions doivent être réunies avant d’engager les dépenses ?|What conditions must be met before committing expenditure?|¿Qué condiciones deben cumplirse antes de comprometer gastos?
Droit des affaires|Business law|Derecho mercantil
Comprendre les premiers repères du droit OHADA|Understanding the basics of OHADA law|Comprender las primeras referencias del derecho OHADA
Identifier les règles communes, les questions locales et les sources à vérifier pour un projet.|Identify common rules, local questions, and sources to check for a project.|Identificar las normas comunes, las cuestiones locales y las fuentes que deben verificarse para un proyecto.
Une harmonisation du droit des affaires|Harmonized business law|Armonización del derecho mercantil
L’OHADA adopte des Actes uniformes applicables dans ses États membres aux matières définies par les textes. Les Actes uniformes et les ressources officielles sont publiés par l’Organisation pour l’Harmonisation en Afrique du Droit des Affaires.|OHADA adopts Uniform Acts that apply in its member states to the areas defined by the texts. The Acts and official resources are published by the Organization for the Harmonization of Business Law in Africa.|OHADA adopta Actos Uniformes aplicables en sus Estados miembros a las materias definidas en los textos. Los Actos y recursos oficiales son publicados por la Organización para la Armonización del Derecho Mercantil en África.
Un projet, plusieurs vérifications|One project, several checks|Un proyecto, varias verificaciones
Le secteur, la forme juridique, le lieu d’établissement, les autorisations, la fiscalité et les règles de procédure peuvent soulever des questions spécifiques. L’harmonisation ne signifie pas que chaque situation se résout sans vérification locale.|The sector, legal form, place of establishment, permits, tax, and procedural rules may raise specific questions. Harmonization does not mean every situation can be resolved without local checks.|El sector, la forma jurídica, el lugar de establecimiento, las autorizaciones, los impuestos y las normas procesales pueden plantear cuestiones específicas. La armonización no significa que cada situación pueda resolverse sin verificaciones locales.
Commencer par les bonnes questions|Start with the right questions|Empezar por las preguntas adecuadas
Déterminez le pays concerné, l’activité réelle, les parties, les contrats à conclure et les formalités envisagées. Vérifiez la version du texte applicable et sa date d’entrée en vigueur.|Identify the country, actual activity, parties, contracts to be entered into, and intended formalities. Check the applicable text's version and effective date.|Determine el país, la actividad real, las partes, los contratos que se celebrarán y los trámites previstos. Verifique la versión del texto aplicable y su fecha de entrada en vigor.
Faire valider ce qui engage|Get binding matters reviewed|Validar lo que implica obligaciones
La constitution d’une société, la rédaction d’actes, un contentieux ou une opération réglementée peuvent exiger l’intervention d’un professionnel habilité. Ce guide n’est pas un avis juridique.|Company formation, drafting legal instruments, litigation, or a regulated transaction may require a qualified professional. This guide is not legal advice.|La constitución de una sociedad, la redacción de documentos jurídicos, un litigio o una operación regulada pueden requerir la intervención de un profesional habilitado. Esta guía no constituye asesoramiento jurídico.
Quel État et quelle juridiction sont concernés ?|Which state and jurisdiction are involved?|¿Qué Estado y jurisdicción están implicados?
Quel texte officiel et quelle version s’appliquent ?|Which official text and version apply?|¿Qué texto oficial y qué versión se aplican?
Existe-t-il des règles nationales complémentaires ?|Are there complementary national rules?|¿Existen normas nacionales complementarias?
Faut-il consulter un professionnel local habilité ?|Should you consult a qualified local professional?|¿Debe consultar a un profesional local habilitado?
Méthode|Method|Método
Bien cadrer une mission de conseil|Scoping a consulting assignment|Definir bien el alcance de una misión de consultoría
Savoir quoi demander et quoi vérifier dans une proposition d’accompagnement.|Know what to ask for and check in a support proposal.|Saber qué solicitar y qué comprobar en una propuesta de acompañamiento.
Décrire le besoin et le contexte|Describe the need and context|Describir la necesidad y el contexto
Une demande claire distingue le problème, les effets constatés, les parties concernées et le résultat attendu. Signalez les contraintes de calendrier, les règles de confidentialité et les travaux déjà réalisés.|A clear request distinguishes the problem, observed effects, parties involved, and expected outcome. Note timing constraints, confidentiality requirements, and work already completed.|Una solicitud clara distingue el problema, los efectos observados, las partes implicadas y el resultado esperado. Indique las limitaciones de calendario, las reglas de confidencialidad y el trabajo ya realizado.
Définir les livrables et les limites|Define deliverables and limits|Definir los resultados y los límites
Une proposition utile précise ce qui sera remis, ce qui ne l’est pas, les hypothèses de travail, les contributions attendues du client et les conditions de modification du périmètre.|A useful proposal specifies what will and will not be delivered, working assumptions, the client's expected contributions, and how the scope may be changed.|Una propuesta útil especifica lo que se entregará y lo que no, las hipótesis de trabajo, las contribuciones que se esperan del cliente y las condiciones para modificar el alcance.
Comprendre le calendrier et les honoraires|Understand the schedule and fees|Comprender el calendario y los honorarios
Vérifiez les étapes, les dates de validation, les frais éventuels, les modalités de facturation et les conséquences d’un report ou d’une interruption. Tout point commercial doit être convenu par écrit.|Check the stages, approval dates, any expenses, billing arrangements, and the consequences of delay or cancellation. All commercial terms should be agreed in writing.|Compruebe las etapas, las fechas de aprobación, los posibles gastos, la facturación y las consecuencias de un aplazamiento o una interrupción. Todas las condiciones comerciales deben acordarse por escrito.
Protéger l’information|Protect information|Proteger la información
Déterminez quelles données sont nécessaires, qui peut y accéder, comment elles seront transmises et combien de temps elles seront conservées. Évitez les pièces contenant des données personnelles non pertinentes.|Determine which data is needed, who may access it, how it will be shared, and how long it will be retained. Avoid documents containing irrelevant personal data.|Determine qué datos son necesarios, quién puede acceder a ellos, cómo se transmitirán y cuánto tiempo se conservarán. Evite documentos que contengan datos personales irrelevantes.
Le résultat attendu est-il vérifiable ?|Can the expected outcome be verified?|¿Se puede verificar el resultado esperado?
Les responsabilités des deux parties sont-elles claires ?|Are both parties' responsibilities clear?|¿Están claras las responsabilidades de ambas partes?
Le traitement des données est-il défini ?|Has data handling been defined?|¿Se ha definido el tratamiento de los datos?
Les honoraires et frais sont-ils explicités par écrit ?|Are fees and expenses stated in writing?|¿Se detallan por escrito los honorarios y gastos?
Investissement|Investment|Inversión
Préparer un projet d’investissement depuis la diaspora|Preparing an investment project from the diaspora|Preparar un proyecto de inversión desde la diáspora
Organiser les informations et les vérifications avant de transférer des fonds ou de s’engager.|Organize information and checks before transferring funds or making a commitment.|Organizar la información y las verificaciones antes de transferir fondos o comprometerse.
Préciser le projet et les objectifs|Clarify the project and objectives|Precisar el proyecto y los objetivos
Indiquez le pays, le secteur, l’horizon, le niveau d’implication recherché et les résultats attendus. Distinguez l’investissement patrimonial, l’activité opérationnelle et le projet familial.|Specify the country, sector, timeframe, desired level of involvement, and expected outcomes. Distinguish between a personal investment, an operating business, and a family project.|Indique el país, el sector, el horizonte temporal, el nivel de participación deseado y los resultados esperados. Distinga entre inversión patrimonial, actividad operativa y proyecto familiar.
Vérifier le terrain et les partenaires|Check the local context and partners|Verificar el contexto local y los socios
Identifiez les interlocuteurs locaux, leurs rôles, les références vérifiables, les autorisations et les responsabilités. Prévoyez des contrôles indépendants adaptés au risque.|Identify local contacts, their roles, verifiable references, permits, and responsibilities. Plan independent checks proportionate to the risk.|Identifique a los interlocutores locales, sus funciones, referencias verificables, autorizaciones y responsabilidades. Prevea comprobaciones independientes proporcionales al riesgo.
Évaluer les risques et les flux|Assess risks and cash flows|Evaluar los riesgos y los flujos
Étudiez les coûts complets, le calendrier, la liquidité, les risques de change et les conditions de rapatriement applicables. Faites valider les questions fiscales et réglementaires par des professionnels compétents.|Review total costs, timing, liquidity, foreign-exchange risks, and applicable repatriation conditions. Have tax and regulatory matters checked by qualified professionals.|Analice los costes totales, el calendario, la liquidez, los riesgos cambiarios y las condiciones de repatriación aplicables. Encargue a profesionales competentes la validación de cuestiones fiscales y regulatorias.
Décider par étapes|Make decisions in stages|Decidir por etapas
Évitez de prendre des engagements irréversibles sur la base de projections non vérifiées. Définissez des conditions de passage, les preuves attendues et les critères qui conduiraient à suspendre le projet.|Avoid irreversible commitments based on unverified projections. Define decision gates, required evidence, and criteria for suspending the project.|Evite compromisos irreversibles basados en proyecciones no verificadas. Defina condiciones para avanzar, pruebas necesarias y criterios para suspender el proyecto.
Les titres, autorisations ou contrats ont-ils été vérifiés indépendamment ?|Have titles, permits, or contracts been independently verified?|¿Se han verificado de forma independiente los títulos, autorizaciones o contratos?
Les hypothèses financières sont-elles documentées ?|Are the financial assumptions documented?|¿Están documentadas las hipótesis financieras?
Qui contrôle les fonds et rend compte de leur utilisation ?|Who controls the funds and reports on their use?|¿Quién controla los fondos e informa de su utilización?
Quels risques ne peuvent pas être assurés ou supprimés ?|Which risks cannot be insured against or eliminated?|¿Qué riesgos no pueden asegurarse ni eliminarse?
Bénin|Benin|Benín
Burkina Faso|Burkina Faso|Burkina Faso
Cameroun|Cameroon|Camerún
République centrafricaine|Central African Republic|República Centroafricana
Comores|Comoros|Comoras
Congo|Republic of the Congo|República del Congo
Côte d’Ivoire|Côte d’Ivoire|Costa de Marfil
République démocratique du Congo|Democratic Republic of the Congo|República Democrática del Congo
Guinée équatoriale|Equatorial Guinea|Guinea Ecuatorial
Gabon|Gabon|Gabón
Guinée|Guinea|Guinea
Guinée-Bissau|Guinea-Bissau|Guinea-Bisáu
Mali|Mali|Malí
Niger|Niger|Níger
Sénégal|Senegal|Senegal
Tchad|Chad|Chad
Togo|Togo|Togo
clarifier la situation|clarify the situation|aclarar la situación
préparer une décision|prepare a decision|preparar una decisión
organiser la mise en œuvre|organize implementation|organizar la implementación
développer des compétences|develop skills|desarrollar competencias
dans les prochaines semaines|within the next few weeks|en las próximas semanas
dans les prochains mois|within the next few months|en los próximos meses
sans échéance arrêtée|with no set deadline|sin un plazo definido
Le formulaire de contact est une maquette et ne transmet pas votre message.|The contact form is a mock-up and does not transmit your message.|El formulario de contacto es una maqueta y no transmite su mensaje.
Carrières|Careers|Carreras
Construire des projets utiles, avec des compétences engagées.|Building meaningful projects with committed expertise.|Construir proyectos útiles con competencias comprometidas.
Vous souhaitez proposer votre profil au Groupe ATTIC ? Voici comment nous contacter et les informations utiles à partager.|Would you like to submit your profile to the ATTIC Group? Here's how to contact us and what information to share.|¿Desea presentar su perfil al Grupo ATTIC? Aquí encontrará cómo contactarnos y qué información compartir.
Candidature spontanée|Unsolicited application|Candidatura espontánea
Présentez votre expérience et vos domaines d’intérêt.|Tell us about your experience and areas of interest.|Presente su experiencia y áreas de interés.
Le site ne publie actuellement aucune offre d’emploi vérifiée. Si vous souhaitez nous transmettre une candidature spontanée, indiquez votre métier, votre expérience, votre disponibilité et le type de collaboration recherché.|The website currently has no verified job openings. If you would like to submit an unsolicited application, tell us your profession, experience, availability, and preferred type of collaboration.|Actualmente, el sitio no publica ofertas de empleo verificadas. Si desea presentar una candidatura espontánea, indique su profesión, experiencia, disponibilidad y el tipo de colaboración que busca.
N’envoyez que les informations nécessaires et évitez d’inclure des données sensibles. Le formulaire de contact est une maquette et ne transmet pas votre message.|Send only necessary information and avoid including sensitive data. The contact form is a mock-up and does not transmit your message.|Envíe únicamente la información necesaria y evite incluir datos sensibles. El formulario de contacto es una maqueta y no transmite su mensaje.
Avant de postuler|Before applying|Antes de postularse
À préparer|What to prepare|Qué preparar
Un CV à jour et adapté au rôle envisagé|An up-to-date CV suited to the role you have in mind|Un CV actualizado y adaptado al puesto deseado
Un court message expliquant votre intérêt|A short message explaining your interest|Un breve mensaje que explique su interés
Vos disponibilités et votre zone géographique|Your availability and location|Su disponibilidad y ubicación
Des références ou exemples de travaux pertinents, si approprié|References or relevant work samples, if appropriate|Referencias o ejemplos de trabajos pertinentes, si procede
Aide & service client|Help & customer service|Ayuda y atención al cliente
Comment obtenir une réponse à votre demande.|How to get a response to your request.|Cómo obtener respuesta a su solicitud.
Retrouvez les réponses fréquentes, les informations sur les demandes et les limites des canaux disponibles sur cette version du site.|Find answers to common questions, information about requests, and the limitations of the channels available on this version of the website.|Encuentre respuestas a preguntas frecuentes, información sobre solicitudes y las limitaciones de los canales disponibles en esta versión del sitio.
1 · Consulter|1 · Browse|1 · Consultar
Consultez les réponses sur les expertises, le déroulement d’une demande, les offres et les contenus du site.|Find answers about our expertise, the request process, services, and website content.|Consulte respuestas sobre nuestras especialidades, el proceso de solicitud, los servicios y el contenido del sitio.
Accéder aux questions fréquentes|View frequently asked questions|Ver preguntas frecuentes
2 · Préparer|2 · Prepare|2 · Preparar
Décrire votre besoin|Describe your needs|Describir sus necesidades
Précisez le contexte, votre objectif, les délais importants et le type d’information dont vous avez besoin.|Describe the context, your objective, key deadlines, and the information you need.|Describa el contexto, su objetivo, los plazos importantes y el tipo de información que necesita.
Lire le guide de cadrage|Read the scoping guide|Leer la guía de encuadre
3 · Contacter|3 · Contact|3 · Contactar
Nous écrire|Write to us|Escríbanos
Consultez la page de contact pour les informations disponibles. Aucun numéro de téléphone ni adresse e-mail de service client n’a été confirmé pour ce site.|Visit the Contact page for available information. No customer service phone number or email address has been confirmed for this website.|Consulte la página de contacto para ver la información disponible. No se ha confirmado ningún teléfono ni correo electrónico de atención al cliente para este sitio.
Voir la page contact|View the Contact page|Ver la página de contacto
À savoir :|Please note:|A tener en cuenta:
le formulaire affiché est une démonstration et n’envoie ni ne stocke les informations saisies. N’y inscrivez pas de données confidentielles. Aucun délai de réponse ni assistance téléphonique n’est annoncé.|the form shown is a demo and does not send or store information entered. Do not enter confidential data. No response time or phone support is announced.|el formulario es una demostración y no envía ni almacena la información introducida. No incluya datos confidenciales. No se anuncia ningún plazo de respuesta ni asistencia telefónica.
Espace client (prototype)|Client area (prototype)|Área de clientes (prototipo)
`

for (const row of additionalRows.trim().split('\n')) {
  const [source, en, es] = row.split('|')
  if (source && en && es) translations.set(source, { en, es })
}
