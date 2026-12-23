import Proyecto from "./Proyecto";

const ProyectoDucaplast = new Proyecto(0,'Pedidos Ducaplast',
    <>
        <strong>Contexto.</strong> Ducaplast necesitaba seguir cada pedido entre ventas, empaque, facturación y despacho.
        <br /><br />
        <strong>Mi aporte.</strong> Desarrollé una aplicación privada donde cada empleado completa las etapas que le corresponden y se administran usuarios, clientes y productos.
        <br /><br />
        <strong>Resultado.</strong> Menos tiempo de operación, menos papel y un historial de las etapas de cada pedido.
    </>,
    'Django, Bootstrap 5, Jinja2, CSS, JavaScript, jQuery, Render, PostgreSQL',
    '06/24', ['/previews/ducaplast.png'], {available:true, URL:'https://ducaplast.com.co/'},
    {available:true, URL:'https://github.com/DavidMojica/ducaplast-ecommerce'}
);

const ProyectoSaludMental = new Proyecto(1, 'Atención psicológica en Bello',
    <>
        <strong>Contexto.</strong> La Secretaría de Salud de Bello atiende llamadas y citas psicológicas.
        <br /><br />
        <strong>Mi aporte.</strong> Desarrollé la aplicación interna que registra cada atención, guarda el historial de los pacientes y define qué puede hacer cada usuario.
        <br /><br />
        <strong>Alcance.</strong> Es de uso interno y no tiene demostración pública.
    </>,
    'Django, Bootstrap 5, Jinja2, CSS, JavaScript, openpyxl, ReportLab, PostgreSQL',
    '11/23', ['/previews/saludmental.jpeg'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/T3'}
);

const ProyectoArriendofinca = new Proyecto(2, 'ArriendoFinca',
    <>
        <strong>Contexto.</strong> Una plataforma para vender, comprar o arrendar inmuebles.
        <br /><br />
        <strong>Mi aporte.</strong> Desarrollé la publicación de anuncios con fotos, ubicación, precio y características, la búsqueda y los paneles donde cada persona administra sus propiedades.
    </>,
    'Django, Bootstrap 5, Jinja2, CSS, JavaScript, PostgreSQL, Raspberry Pi, API',
    '05/24', ['/previews/arriendofinca.png'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/arriendofinca-II'}
);

const ProyectoDavidaStore = new Proyecto(3, 'Davida Store',
    <>
        Página de presentación y catálogo en línea para una tienda de artículos varios.
    </>,
    'Next.js, Tailwind CSS, Vercel',
    '06/24', ['/previews/davidastore.png'], {available:true, URL: 'https://www.davidastore.com/'}, {available:true, URL:'https://github.com/DavidMojica/davida-store'}
);

const ProyectoSkyHub = new Proyecto(4, 'SkyHub',
    <>
        Sitio web para explorar objetos del cielo. Reúne datos de la NASA, de Solar System OpenData y de las personas que están en el espacio.
    </>,
    'Next.js, Tailwind CSS, API de la NASA, Solar System OpenData API, People In The Space API',
    '04/24', ['/previews/skyhub.png'], {available:true, URL:'https://skyhub2.vercel.app/'}, {available:true, URL:'https://github.com/DavidMojica/SkyHub'}
)

const ProyectoAlkostoPowerBI = new Proyecto(6, 'Tablero de utilidades',
    <>
        <strong>Datos ficticios.</strong> La empresa y las cifras se modificaron para mostrar un ejemplo.
        <br /><br />
        El tablero presenta utilidad y márgenes de 2019 a 2021 con gráficos que se filtran al hacer clic.
        <br /><br />
        Para abrir el archivo necesitas Power BI Desktop.
    </>,
    'Power BI', '06/24', ['/previews/alkosto.png'], {available:false, URL:undefined}, {available: false, URL:undefined}, {available:true, URL:'/downloads/reporte.pbix'}
)


const ProyectoAstroid = new Proyecto (5, 'Astroid',
    <>
        La versión de SkyHub para celular, hecha en Java con las mismas fuentes.
    </>,
    'Java, Material Design, API de la NASA, Solar System OpenData API, People In The Space API',
    '04/24', ['/previews/astroid.png'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/Astroid'}
)


const ProyectoArduinoSemáforo = new Proyecto (7, "Semáforo inteligente",
    <>
        Un sensor de ultrasonido detecta a un peatón y una placa Arduino inicia el cambio a rojo, con un tiempo de espera entre ciclos. Es un prototipo que puedes probar en el simulador.
    </>,
    'Arduino, C++', '09/23', ['/previews/semaforointeligente.png'], {available:true, URL:'https://wokwi.com/projects/375798460804393985'}, {available:false, URL:undefined}
)

const ProyectoJumbleBot = new Proyecto (8, "Jumble",
    <>
        Jumble es un bot de Discord que inicia partidas en español, inglés o portugués.
        <br /><br />
        El bot muestra varias letras al azar y los jugadores forman palabras en el idioma elegido para ganar puntos. Gana quien más puntos tenga al final.
        <br /><br />
        Cada idioma tiene entre 250.000 y 350.000 palabras disponibles.
    </>,
    'Python, Discord', '08/23', ['/previews/jumble.png'], {available:false, URL:undefined}, {available: true, URL:'https://github.com/DavidMojica/Jumble'}
)

const ProyectoTuliaTell = new Proyecto(9, 'Análisis de llamadas con IA',
    <>
        <strong>Contexto.</strong> Análisis de llamadas en Laproff. La aplicación transcribe cada llamada, la resume y califica de 0 a 5 la satisfacción, el tono, la empatía y la claridad.
        <br /><br />
        <strong>Mi aporte.</strong> Desarrollé la aplicación y entrené el modelo que detecta sentimientos y clasifica el contenido.
        <br /><br />
        <strong>Alcance.</strong> Caso interno de Laproff. Sin demo pública ni código fuente.
    </>
    ,'Blazor, .NET 9','01/25',['/previews/tuliatell.png', '/previews/tuliatell_2.jpg', '/previews/tuliatell_3.jpg'], {available:false, URL:undefined}, {available:false, URL:undefined})

const ProyectoLaproff360 = new Proyecto(
10, 'Laproff360 · Portal empresarial',
    <>
        <strong>Contexto.</strong> Portal corporativo PWA para centralizar procesos financieros, de compras, nómina y calidad en Laproff.
        <br /><br />
        <strong>Mi aporte.</strong> Diseñé y desarrollé Laproff360: más de 40 módulos sobre 4 APIs independientes, con permisos por rol, integraciones empresariales y servicios desacoplados. Lideré la migración de aplicaciones Windows Forms hacia una arquitectura web con EF Core y versionado de API.
        <br /><br />
        <strong>Operación.</strong> Entregas semanales con CI/CD en Azure DevOps, pruebas y validaciones en QA, soporte y mantenimiento evolutivo. Plataforma interna; el código y los datos de la empresa no son públicos.
    </>,
    'Blazor, PWA, C#, .NET, ASP.NET Core, EF Core, SQL Server, Azure DevOps', 'Laproff, desde 2024', ['/previews/lap360.jpg', '/previews/lap360_2.jpg', '/previews/lap360_3.jpg'], {available:false}, {available:false}
);

const ProyectoComprasSAP = new Proyecto(11, 'Compras y contabilidad en SAP',
    <><strong>Contexto.</strong> Automatización de procesos de compras y cartera en Laproff.
    <br /><br /><strong>Mi aporte.</strong> Integré solicitudes, órdenes de compra y aprobaciones con SAP Business One mediante Service Layer. Automaticé pagos recibidos masivos, reconciliaciones internas, asientos y notas crédito, con procesamiento en segundo plano y reintentos controlados.
    <br /><br /><strong>Resultado medido.</strong> El proceso de compras redujo su tiempo en un 80 %, según la medición de la Dirección de Compras.
    <br /><br />Caso interno de Laproff. Sin demo pública ni código fuente.</>,
    'C#, .NET, SAP Business One Service Layer, Hangfire', 'Laproff, desde 2024', [], {available:false}, {available:false});

const ProyectoLegalizaciones = new Proyecto(12, 'Legalización de gastos con IA',
    <><strong>Contexto.</strong> Gestión de legalizaciones de tarjeta de crédito, desde el extracto bancario hasta el cierre contable.
    <br /><br /><strong>Mi aporte.</strong> Construí la ingesta diaria de movimientos de 3 bancos, el motor de conciliación y la detección de diferencias por factura. Integré lectura de facturas con IA y cruce de proveedores mediante embeddings, evaluando los modelos por exactitud, latencia y costo.
    <br /><br /><strong>Alcance.</strong> Seguimiento de movimientos y diferencias para apoyar el cierre contable. Caso interno de Laproff; acceso restringido a los usuarios autorizados.</>,
    'C#, .NET, IA documental, embeddings, SAP Business One', 'Laproff, desde 2024', [], {available:false}, {available:false});

const ProyectoCotizador = new Proyecto(13, 'Cotizador de obras y negociación',
    <><strong>Contexto.</strong> Licitaciones por especialidad y negociación con proveedores en Laproff.
    <br /><br /><strong>Mi aporte.</strong> Desarrollé invitaciones a proveedores registrados o sin cuenta, comparativos de ofertas con recomendación y un motor de negociación respaldado por el historial de compras en SAP. Incluye asesoría con IA, contraofertas por rondas de precio y plazo, y seguimiento del ahorro negociado.
    <br /><br /><strong>Objetivo.</strong> Reducir el costo de las compras y dar trazabilidad a las negociaciones. Permite comparar ofertas y consultar el historial que respalda cada negociación. Caso interno sin demo pública.</>,
    'Integraciones SAP, APIs e IA aplicada', 'Laproff, desde 2024', [], {available:false}, {available:false});

const ProyectoOficinaIA = new Proyecto(14, 'Oficina IA · Gemelo digital',
    <><strong>Contexto.</strong> Visibilidad del trabajo del equipo de ingeniería para detectar bloqueos a tiempo.
    <br /><br /><strong>Mi aporte.</strong> Desarrollé un gemelo digital 3D que muestra quién trabaja con Claude Code y en qué proyecto. Consolida tareas, revisiones pendientes, pruebas y despliegues de Dev, QA y Producción desde Azure DevOps en modo de solo lectura, con asistente conversacional y resumen diario.
    <br /><br /><strong>Privacidad.</strong> Utiliza solo metadatos y consentimiento previo. Caso interno de Laproff; no se publican datos del equipo ni código fuente.</>,
    'Azure DevOps, integración con Claude Code, visualización 3D', 'Laproff, desde 2024', [], {available:false}, {available:false});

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
