import { MetadataRoute } from "next";
import { profile } from "./profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/projects", "/contact"].map(path => ({
    url: `${profile.website}${path}`,
    ...(path === "" && { images: [`${profile.website}/david-mojica.jpg`] }),
  }));
}
