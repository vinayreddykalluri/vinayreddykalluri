import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vinay Reddy Kalluri - Personal Website",
    short_name: "VRK",
    description:
      "Senior Java Backend Engineer portfolio focused on scalable microservices and distributed systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2039f0",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
