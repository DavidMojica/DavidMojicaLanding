import Proyecto from "./Proyecto";

const ProyectoDucaplast = new Proyecto(0,'Ducaplast Ecommerce',
    <>
        Ducaplast Ecommerce es una aplicación web de uso privado diseñada para optimizar el proceso de venta de los productos de la empresa, así como el proceso de empaquetamiento, facturación, despacho y entrega de los diversos pedidos.
        <br /><br />
        Esta aplicación también segmenta los empleados por roles, por lo que los empleados pueden ver, manipular y completar diferentes procesos y etapas del pedido de acuerdo con sus responsabilidades en la empresa. Además, la aplicación también permite una administración eficiente de usuarios, clientes y productos desde un panel muy cómodo e intuitivo.
        <br /><br />
        El sistema permitió reducir tiempos operativos y uso de papel, y dar trazabilidad a cada pedido mediante historiales de sus etapas.
    </>,
    'DJANGO, Bootstrap 5, Jinja 2, MVC, OOP, ORM, Css, JavaScript, JQuery, RENDER, PostgreSQL',
    '06/24', ['/previews/ducaplast.png'], {available:true, URL:'https://ducaplast.com.co/'},
    {available:true, URL:'https://github.com/DavidMojica/ducaplast-ecommerce'}
);

const ProyectoSaludMental = new Proyecto(1, 'Salud Mental',
    <>
        Salud Mental es una aplicación web de uso interno que fue desarrollada para la gestión de llamadas de atención psicológica en la Secretaría de Salud de Bello, Antioquia.
        <br />
        Su objetivo principal es recopilar los datos de las llamadas de los usuarios que requieren atención psicológica, así como de las citas psicológicas presenciales. Esta herramienta crea un historial detallado de pacientes y sus síntomas con la finalidad de prestar servicios más personalizados, eficientes y mejorar la capacidad para prevenir ciertos síntomas de manera más precisa.
        <br /><br />
        Este programa segmenta a sus usuarios por roles, cada tipo de usuario tiene sus responsabilidades en la plataforma. Posee un panel de administración de usuarios y de pacientes. Es un proyecto de uso interno y no cuenta con una demo pública.
    </>,
    'DJANGO, Bootstrap 5, Jinja 2, MVC, OOP, ORM, Css, JavaScript, Openpyxl, Reportlab, PostgreSQL',
    '11/23', ['/previews/saludmental.jpeg'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/T3'}
);

const ProyectoArriendofinca = new Proyecto(2, 'Arriendofinca.com',
    <>
        Plataforma inmobiliaria abierta que permite a los usuarios, tanto particulares como agentes inmobiliarios publicar anuncios detallados de sus propiedades, incluyendo las características claves como fotos, ubicación, tamaño, precio, descripción, habitaciones y otros aspectos.
        <br /><br />
        La finalidad de esta plataforma es crear un mercado accesible que permite a los usuarios interesados en comprar o alquilar propiedades encontrarlas fácilmente según sus necesidades y preferencias.
        <br /><br />
        Esta aplicación posee diversos paneles de control para las propiedades e información personal para facilitar la publicación de inmuebles.
    </>,
    'DJANGO, Bootstrap 5, Jinja 2, MVC, OOP, ORM, Css, JavaScript, PostgreSQL, Raspberry PI, API',
    '05/24', ['/previews/arriendofinca.png'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/arriendofinca-II'}
);

const ProyectoDavidaStore = new Proyecto(3, 'Davida Store',
    <>
        Landing page de tienda online de artículos varios. Contiene una página de landing y un catálogo de productos.
    </>,
    'NextJS, Tailwind, Vercel',
    '06/24', ['/previews/davidastore.png'], {available:true, URL: 'https://www.davidastore.com/'}, {available:true, URL:'https://github.com/DavidMojica/davida-store'}
);

const ProyectoSkyHub = new Proyecto(4, 'SkyHub',
    <>
        Aplicación web que muestra información útil sobre los objetos celestes, se consumen diversas API como fuentes de información, como por ejemplo la API de la Nasa, para mayor precisión de los datos.
    </>,
    'NextJS, Tailwind, API de la Nasa, Solar System OpenData API, People In The Space API',
    '04/24', ['/previews/skyhub.png'], {available:true, URL:'https://skyhub2.vercel.app/'}, {available:true, URL:'https://github.com/DavidMojica/SkyHub'}
)

const ProyectoAlkostoPowerBI = new Proyecto(6, 'Dashboard Alkosto',
    <>
        Dashboard empresarial donde se representa la utilidad y los márgenes de ganancia interna en el periodo 2019 - 2021. <br />
        Cada gráfico presenta información valiosa y es completamente interactivo, permitiendo la filtración dinámica de datos para descubrir patrones y obtener insights útiles. <br /> <br />
        Nota <br />
        Tanto los datos como la empresa mostrada fueron alterados con el fin de dar a conocer un ejemplo de resultado final. Los datos de cada empresa en un ámbito real son protegidos y sólo pueden ser accedidos por personas con acceso autorizado a ellos. <br /> <br />
        Nota de descarga <br />
        Puede descargar y visualizar el Dashboard si tiene instalado Microsoft Power BI Desktop en su PC, de lo contrario, no puede.
    </>,
    'Power BI', '06/24', ['/previews/alkosto.png'], {available:false, URL:undefined}, {available: false, URL:undefined}, {available:true, URL:'/downloads/reporte.pbix'}
)


const ProyectoAstroid = new Proyecto (5, 'Astroid',
    <>
        Aplicación móvil que muestra información útil sobre los objetos celestes, se consumen diversas API como fuentes de información, como por ejemplo la API de la Nasa, para mayor precisión de los datos.
    </>,
    'Java, MaterialDesign, API de la Nasa, Solar System OpenData API, People In The Space API',
    '04/24', ['/previews/astroid.png'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/Astroid'}
)


const ProyectoArduinoSemáforo = new Proyecto (7, "Semáforo inteligente",
    <>
        Semáforo inteligente que al detectar a un peatón cerca, inicia automáticamente el ciclo de cambio de luces hacia el rojo después de cierto tiempo de enfriamiento. <br />
        El sistema está constituido por una placa Arduino y un sensor de ultrasonido para detectar la proximidad de la persona. <br /> <br />
        Se puede replicar a escala y hacerlo funcionar en cualquier semáforo donde se instale.
    </>,
    'Arduino, C++', '09/23', ['/previews/semaforointeligente.png'], {available:true, URL:'https://wokwi.com/projects/375798460804393985'}, {available:true, URL:'https://wokwi.com/projects/375798460804393985'}
)

const ProyectoJumbleBot = new Proyecto (8, "Jumble - Bot de Discord",
    <>
        Jumble es un bot que funciona dentro de la aplicación de Discord. Dicho bot puede iniciar una partida de Jumble en inglés, español o portugués. <br />
        Dependiendo del idioma seleccionado, el bot arroja varios caracteres al azar con los que los jugadores deben de formar palabras en dicho idioma para ganar puntos y al final gana quien más puntos haya hecho en la partida. <br />
        Hay entre 250.000 y 350.000 palabras disponibles por idioma.
    </>,
    'Python, Discord', '08/23', ['/previews/jumble.png'], {available:false, URL:undefined}, {available: true, URL:'https://github.com/DavidMojica/Jumble'}
)

const ProyectoTuliaTell = new Proyecto(9, 'IA Llamadas',
    <>
        Esta aplicación utiliza un modelo de IA entrenado por mí, orientado al análisis de llamadas. Detecta sentimientos, clasifica contenido y califica aspectos clave de la experiencia del cliente. Evalúa ítems como satisfacción, tono, empatía y claridad, otorgando una puntuación de 0 a 5.
        También transcribe la llamada y genera un resumen automático sin importar su extensión.
    </>
    ,'Blazor, .Net 9','01/25',['/previews/tuliatell.png', '/previews/tuliatell_2.jpg', '/previews/tuliatell_3.jpg'], {available:false, URL:undefined}, {available:false, URL:undefined})

const ProyectoLaproff360 = new Proyecto(
10, 'Laproff360 · Portal empresarial',
    <>
        <strong>Contexto.</strong> Portal corporativo PWA para centralizar procesos financieros, de compras, nómina y calidad en Laproff.
        <br /><br />
        <strong>Mi aporte.</strong> Diseñé y desarrollé Laproff360: más de 40 módulos sobre 4 APIs independientes, con permisos por rol, integraciones empresariales y servicios desacoplados. Lideré la migración de aplicaciones Windows Forms hacia una arquitectura web con EF Core y versionado de API.
        <br /><br />
        <strong>Operación.</strong> Entregas semanales con CI/CD en Azure DevOps, pruebas y validaciones en QA, soporte y mantenimiento evolutivo. Plataforma interna; el código y los datos de la empresa no son públicos.
    </>,
    'Blazor, PWA, C#, .NET, ASP.NET Core, EF Core, SQL Server, Azure DevOps', 'Durante mi etapa en Laproff', ['/previews/lap360.jpg', '/previews/lap360_2.jpg', '/previews/lap360_3.jpg'], {available:false}, {available:false}
);

const ProyectoComprasSAP = new Proyecto(11, 'Compras y contabilidad en SAP',
    <><strong>Contexto.</strong> Automatización de procesos de compras y cartera en Laproff.
    <br /><br /><strong>Mi aporte.</strong> Integré solicitudes, órdenes de compra y aprobaciones con SAP Business One mediante Service Layer. Automaticé pagos recibidos masivos, reconciliaciones internas, asientos y notas crédito, con procesamiento en segundo plano y reintentos controlados.
    <br /><br /><strong>Resultado medido.</strong> El proceso de compras redujo su tiempo en un 80 %, según la medición de la Dirección de Compras.
    <br /><br />Caso interno de Laproff. Sin demo pública ni código fuente.</>,
    'C#, .NET, SAP Business One Service Layer, Hangfire', 'Durante mi etapa en Laproff', [], {available:false}, {available:false});

const ProyectoLegalizaciones = new Proyecto(12, 'Legalizaciones e IA documental',
    <><strong>Contexto.</strong> Gestión de legalizaciones de tarjeta de crédito, desde el extracto bancario hasta el cierre contable.
    <br /><br /><strong>Mi aporte.</strong> Construí la ingesta diaria de movimientos de 3 bancos, el motor de conciliación y la detección de diferencias por factura. Integré lectura de facturas con IA y cruce de proveedores mediante embeddings, evaluando los modelos por exactitud, latencia y costo.
    <br /><br /><strong>Alcance.</strong> Seguimiento de movimientos y diferencias para apoyar el cierre contable. Caso interno de Laproff; acceso restringido a los usuarios autorizados.</>,
    'C#, .NET, IA documental, embeddings, SAP Business One', 'Durante mi etapa en Laproff', [], {available:false}, {available:false});

const ProyectoCotizador = new Proyecto(13, 'Cotizador de obras y negociación',
    <><strong>Contexto.</strong> Licitaciones por especialidad y negociación con proveedores en Laproff.
    <br /><br /><strong>Mi aporte.</strong> Desarrollé invitaciones a proveedores registrados o sin cuenta, comparativos de ofertas con recomendación y un motor de negociación respaldado por el historial de compras en SAP. Incluye asesoría con IA, contraofertas por rondas de precio y plazo, y seguimiento del ahorro negociado.
    <br /><br /><strong>Objetivo.</strong> Reducir el costo de las compras y dar trazabilidad a las negociaciones. Permite comparar ofertas y consultar el historial que respalda cada negociación. Caso interno sin demo pública.</>,
    'Integraciones SAP, APIs e IA aplicada', 'Durante mi etapa en Laproff', [], {available:false}, {available:false});

const ProyectoOficinaIA = new Proyecto(14, 'Oficina IA · Gemelo digital',
    <><strong>Contexto.</strong> Visibilidad del trabajo del equipo de ingeniería para detectar bloqueos a tiempo.
    <br /><br /><strong>Mi aporte.</strong> Desarrollé un gemelo digital 3D que muestra quién trabaja con Claude Code y en qué proyecto. Consolida tareas, revisiones pendientes, pruebas y despliegues de Dev, QA y Producción desde Azure DevOps en modo de solo lectura, con asistente conversacional y resumen diario.
    <br /><br /><strong>Privacidad.</strong> Utiliza solo metadatos y consentimiento previo. Caso interno de Laproff; no se publican datos del equipo ni código fuente.</>,
    'Azure DevOps, integración con Claude Code, visualización 3D', 'Durante mi etapa en Laproff', [], {available:false}, {available:false});

const ProyectoCirculo = new Proyecto(15, 'Círculo',
    <>
        <strong>Contexto.</strong> Aplicación web para grupos que comparten una suscripción: muestra quién pagó y quién falta cada mes.
        <br /><br />
        <strong>Mi aporte.</strong> Diseñé y desarrollé el producto: panel para administrar grupos, integrantes, cuotas y pagos, historial por mes y una página pública que el grupo consulta desde un enlace, sin crear cuenta. Se puede entrar con Google, GitHub, Discord o usuario y contraseña, y recuperar el acceso con códigos de un solo uso.
        <br /><br />
        <strong>Identidad.</strong> Marca propia con 16 personajes, texturas de papel, animaciones, temas claro y oscuro, y soporte para movimiento reducido. Los pagos se registran manualmente; Círculo no cobra dinero.
    </>,
    'Next.js, React, TypeScript, Supabase, PostgreSQL, Framer Motion, Atropos, Vercel',
    '12/26', ['/previews/circulo_portada.jpg', '/previews/circulo.jpg', '/previews/circulo_2.jpg', '/previews/circulo_3.jpg'], {available:true, URL:'https://circulo.clarani.com'}, {available:false}
);

export const ProyectosPrincipales:Proyecto[] = [
    ProyectoCirculo, ProyectoLaproff360, ProyectoComprasSAP, ProyectoLegalizaciones,
    ProyectoCotizador, ProyectoOficinaIA, ProyectoDucaplast
];

export const ProyectosAll:Proyecto[] = [
    ...ProyectosPrincipales, ProyectoTuliaTell, ProyectoSaludMental,
    ProyectoDavidaStore, ProyectoAlkostoPowerBI, ProyectoArriendofinca,
    ProyectoSkyHub, ProyectoAstroid, ProyectoJumbleBot, ProyectoArduinoSemáforo
];
