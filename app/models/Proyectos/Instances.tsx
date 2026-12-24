import Proyecto from "./Proyecto";

const ProyectoDucaplast = new Proyecto(0,'Pedidos Ducaplast',
    <>
        <p><strong>Reto.</strong> Seguir cada pedido entre ventas, empaque, facturación y despacho.</p>
        <p><strong>Solución.</strong> Una aplicación privada donde cada empleado completa su etapa y se administran usuarios, clientes y productos.</p>
        <p><strong>Resultado.</strong> Menos tiempo de operación, menos papel y el historial completo de cada pedido.</p>
    </>,
    'Django, Bootstrap 5, Jinja2, CSS, JavaScript, jQuery, Render, PostgreSQL',
    '06/24', ['/previews/ducaplast.png'], {available:true, URL:'https://ducaplast.com.co/'},
    {available:true, URL:'https://github.com/DavidMojica/ducaplast-ecommerce'}
);

const ProyectoSaludMental = new Proyecto(1, 'Atención psicológica en Bello',
    <>
        <p><strong>Reto.</strong> Registrar las llamadas y citas psicológicas que atiende la Secretaría de Salud de Bello.</p>
        <p><strong>Solución.</strong> Una aplicación interna con el registro de cada atención, el historial de los pacientes y permisos por usuario.</p>
    </>,
    'Django, Bootstrap 5, Jinja2, CSS, JavaScript, openpyxl, ReportLab, PostgreSQL',
    '11/23', ['/previews/saludmental.jpeg'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/T3'}
);

const ProyectoArriendofinca = new Proyecto(2, 'ArriendoFinca',
    <>
        <p><strong>Reto.</strong> Reunir en un solo sitio a quienes venden, compran o arriendan inmuebles.</p>
        <p><strong>Solución.</strong> Anuncios con fotos, ubicación y precio, un buscador y un panel para que cada persona administre sus propiedades.</p>
    </>,
    'Django, Bootstrap 5, Jinja2, CSS, JavaScript, PostgreSQL, Raspberry Pi, API',
    '05/24', ['/previews/arriendofinca.png'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/arriendofinca-II'}
);

const ProyectoDavidaStore = new Proyecto(3, 'Davida Store',
    <>
        <p>La vitrina en línea de una tienda de artículos varios: presentación y catálogo en un solo sitio.</p>
    </>,
    'Next.js, Tailwind CSS, Vercel',
    '06/24', ['/previews/davidastore.png'], {available:true, URL: 'https://www.davidastore.com/'}, {available:true, URL:'https://github.com/DavidMojica/davida-store'}
);

const ProyectoSkyHub = new Proyecto(4, 'SkyHub',
    <>
        <p>Un sitio para explorar planetas, asteroides y otros objetos del cielo con datos de la NASA. También muestra quiénes están ahora en el espacio.</p>
    </>,
    'Next.js, Tailwind CSS, API de la NASA, Solar System OpenData API, People In The Space API',
    '04/24', ['/previews/skyhub.png'], {available:true, URL:'https://skyhub2.vercel.app/'}, {available:true, URL:'https://github.com/DavidMojica/SkyHub'}
)

const ProyectoTableroUtilidades = new Proyecto(6, 'Tablero de utilidades',
    <>
        <p>Utilidad y márgenes de 2019 a 2021 en un solo tablero. Al hacer clic en un gráfico, los demás se filtran.</p>
        <p><strong>Datos ficticios.</strong> La empresa y las cifras se modificaron para mostrar el ejemplo.</p>
    </>,
    'Power BI', '06/24', ['/previews/tablero.png'], {available:false, URL:undefined}, {available: false, URL:undefined}
)


const ProyectoAstroid = new Proyecto (5, 'Astroid',
    <>
        <p>SkyHub en versión para celular, hecha en Java y con las mismas fuentes de datos.</p>
    </>,
    'Java, Material Design, API de la NASA, Solar System OpenData API, People In The Space API',
    '04/24', ['/previews/astroid.png'], {available:false, URL:undefined}, {available:true, URL:'https://github.com/DavidMojica/Astroid'}
)


const ProyectoArduinoSemáforo = new Proyecto (7, "Semáforo inteligente",
    <>
        <p>Un sensor detecta al peatón, la placa Arduino cambia el semáforo a rojo y espera antes del siguiente ciclo. Puedes probarlo en el simulador.</p>
    </>,
    'Arduino, C++', '09/23', ['/previews/semaforointeligente.png'], {available:true, URL:'https://wokwi.com/projects/375798460804393985'}, {available:false, URL:undefined}
)

const ProyectoJumbleBot = new Proyecto (8, "Jumble",
    <>
        <p>El bot muestra letras al azar y los jugadores forman palabras en español, inglés o portugués. Gana quien sume más puntos.</p>
        <p><strong>Vocabulario.</strong> Entre 250.000 y 350.000 palabras por idioma.</p>
    </>,
    'Python, Discord', '08/23', ['/previews/jumble.png'], {available:false, URL:undefined}, {available: true, URL:'https://github.com/DavidMojica/Jumble'}
)

const ProyectoTuliaTell = new Proyecto(9, 'Análisis de llamadas con IA',
    <>
        <p><strong>Reto.</strong> Convertir las llamadas en información para mejorar la experiencia del cliente.</p>
        <p><strong>Solución.</strong> Analítica con IA dentro de una aplicación: resume cada llamada y califica de 0 a 5 la satisfacción, el tono, la empatía y la claridad. Entrené el modelo que detecta los sentimientos.</p>
    </>
    ,'Blazor, .NET 9','01/25',['/previews/tuliatell.png', '/previews/tuliatell_2.jpg', '/previews/tuliatell_3.jpg'], {available:false, URL:undefined}, {available:false, URL:undefined})

const ProyectoLaproff360 = new Proyecto(
10, 'Laproff360',
    <>
        <p><strong>Reto.</strong> Reunir finanzas, compras, nómina y calidad en un solo portal.</p>
        <p><strong>Solución.</strong> Diseñé y desarrollé Laproff360: más de 40 módulos sobre 4 APIs, con permisos por rol. También lideré el paso de las aplicaciones de Windows a la web.</p>
        <p><strong>Operación.</strong> Entregas semanales con pruebas, soporte y mejoras continuas.</p>
    </>,
    'Blazor, PWA, C#, .NET, ASP.NET Core, EF Core, SQL Server, Azure DevOps', 'Laproff, desde 2024', ['/previews/lap360.jpg', '/previews/lap360_2.jpg', '/previews/lap360_3.jpg'], {available:false}, {available:false}
);

const ProyectoComprasSAP = new Proyecto(11, 'Compras y contabilidad en SAP',
    <>
        <p><strong>Reto.</strong> Llevar compras y cartera a SAP Business One sin digitar a mano.</p>
        <p><strong>Solución.</strong> Solicitudes, órdenes y aprobaciones conectadas con SAP, y registro automático de pagos, reconciliaciones, asientos y notas crédito.</p>
        <p><strong>Resultado.</strong> 80 % menos tiempo en el proceso de compras, según la medición de la Dirección de Compras.</p>
    </>,
    'C#, .NET, SAP Business One Service Layer, Hangfire', 'Laproff, desde 2024', [], {available:false}, {available:false});

const ProyectoLegalizaciones = new Proyecto(12, 'Legalización de gastos con IA',
    <>
        <p><strong>Reto.</strong> Controlar los gastos de tarjeta de crédito, del extracto bancario al cierre contable.</p>
        <p><strong>Solución.</strong> Los movimientos de 3 bancos entran a diario, la IA lee las facturas y el sistema las cruza para señalar cada diferencia.</p>
        <p><strong>Resultado.</strong> Las diferencias quedan a la vista para el cierre contable.</p>
    </>,
    'C#, .NET, IA documental, embeddings, SAP Business One', 'Laproff, desde 2024', [], {available:false}, {available:false});

const ProyectoCotizador = new Proyecto(13, 'Cotizador de obras y negociación',
    <>
        <p><strong>Reto.</strong> Reducir el costo de las compras y dejar rastro de cada negociación.</p>
        <p><strong>Solución.</strong> Invitaciones a proveedores, comparación de ofertas con recomendación y negociación por rondas, con asesoría de IA y el historial de compras de SAP.</p>
        <p><strong>Resultado.</strong> Cada negociación queda con su respaldo y su ahorro registrado.</p>
    </>,
    'Integraciones SAP, APIs e IA aplicada', 'Laproff, desde 2024', [], {available:false}, {available:false});

const ProyectoOficinaIA = new Proyecto(14, 'Oficina IA · Gemelo digital',
    <>
        <p><strong>Reto.</strong> Ver el trabajo del equipo de ingeniería y detectar bloqueos a tiempo.</p>
        <p><strong>Solución.</strong> Un gemelo digital en 3D que reúne tareas, revisiones, pruebas y despliegues desde Azure DevOps, con un asistente conversacional y un resumen diario.</p>
        <p><strong>Privacidad.</strong> Usa solo metadatos y con consentimiento previo.</p>
    </>,
    'Azure DevOps, integración con Claude Code, visualización 3D', 'Laproff, desde 2024', [], {available:false}, {available:false});

const ProyectoCirculo = new Proyecto(15, 'Círculo',
    <>
        <p><strong>Reto.</strong> Saber quién pagó y quién falta en una suscripción compartida.</p>
        <p><strong>Solución.</strong> Un panel para grupos, cuotas y pagos, con historial por mes y una página que el grupo consulta desde un enlace, sin crear cuenta.</p>
        <p><strong>Identidad.</strong> Marca propia con 16 personajes, texturas de papel, animaciones y temas claro y oscuro. Círculo no cobra dinero: los pagos se registran a mano.</p>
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
    ProyectoDavidaStore, ProyectoTableroUtilidades, ProyectoArriendofinca,
    ProyectoSkyHub, ProyectoAstroid, ProyectoJumbleBot, ProyectoArduinoSemáforo
];
