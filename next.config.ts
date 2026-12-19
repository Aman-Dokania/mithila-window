import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/windows-purnia", destination: "/service-areas/purnia", permanent: true },
      { source: "/mosquito-mesh-sliding", destination: "/products/mesh-sliding", permanent: true },
      { source: "/sliding-windows", destination: "/products/sliding-systems", permanent: true },
      { source: "/casement-windows", destination: "/products/upvc-windows", permanent: true },
      { source: "/sliding-door", destination: "/products/sliding-systems", permanent: true },
      { source: "/casement-doors", destination: "/services", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/invisible-grill", destination: "/products/invisible-grills", permanent: true },
      { source: "/windows-katihar", destination: "/service-areas/katihar", permanent: true },
      { source: "/windows-bhagalpur", destination: "/service-areas/bhagalpur", permanent: true },
    ];
  },
};

export default nextConfig;
