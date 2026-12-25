import { MetadataRoute } from "next";
import { profile } from "./profile";
import { slugs } from "./models/Proyectos/Resumenes";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/projects", "/contact", ...Object.values(slugs).map(slug => `/projects/${slug}`)].map(path => ({
    url: `${profile.website}${path}`,
    ...(path === "" && { images: [`${profile.website}/david-mojica.jpg`] }),
  }));
}
