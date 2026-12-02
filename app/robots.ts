import { MetadataRoute } from "next";
import { profile } from "./profile";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${profile.website}/sitemap.xml` };
}
