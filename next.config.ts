import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // keep links to renamed or removed case studies alive
  redirects: async () => [
    {
      source: '/:lang(en|de|es)/projects/reciply',
      destination: '/:lang/projects/redukt',
      permanent: true,
    },
    {
      source: '/:lang(en|de|es)/projects/amplify',
      destination: '/:lang/projects/docket',
      permanent: true,
    },
    {
      source: '/:lang(en|de|es)/projects/ksoko',
      destination: '/:lang/projects',
      permanent: false,
    },
  ],
};

export default nextConfig;
