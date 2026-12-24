import PageClient from "./page.client";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Proyectos de software",
  description: "Proyectos de David Mojica: Círculo, sistemas internos de Laproff, trabajos para clientes y proyectos personales.",
  path: "/projects",
});

export default function Page() { return <PageClient />; }
