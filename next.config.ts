import type { NextConfig } from "next";
const { PAGE_1_HOST } = process.env
const nextConfig: NextConfig = {
  // async rewrites() {
  //   return [
  //     {
  //       source: "/page-1",
  //       destination: `${PAGE_1_HOST}/page-1`,
  //     },
  //     {
  //       source: "/page-1/:path+",
  //       destination: `${PAGE_1_HOST}/page-1/:path+`,
  //     },
  //   ];
  // },

};

export default nextConfig;
