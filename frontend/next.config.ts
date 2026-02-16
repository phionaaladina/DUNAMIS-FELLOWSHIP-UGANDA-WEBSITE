// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // ✅ Make Next.js export static HTML
  trailingSlash: true, // optional: adds trailing slash to URLs
};

export default nextConfig;