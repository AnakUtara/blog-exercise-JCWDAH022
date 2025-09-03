import type { NextConfig } from "next";
import withFlowbiteReact from "flowbite-react/plugin/nextjs";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "backendlessappcontent.com",
        pathname:
          "/230F1005-32EC-4105-8308-27A0120EEFAC/9E95F814-B2B8-491F-A0BB-12B7DB062945/files/posts/**",
      },
    ],
  },
};

export default withFlowbiteReact(nextConfig);
