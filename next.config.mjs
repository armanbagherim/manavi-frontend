const nextConfig = {
  ...(process.env.NODE_ENV === "development" && process.env.APP_DOWNLOAD_PREVIEW_DIST === "true" ? { distDir: ".next-download-preview" } : {}),
  eslint: {
    // Allow production builds to successfully complete even if there are ESLint errors
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.alirezaabdi.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "c223346.parspack.net",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "trustseal.enamad.ir",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "c.animaapp.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "logoyab.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "0.0.0.0",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.alirezaabdi.com",
        port: "",
        pathname: "/**",
      }
    ],
  },
}

export default nextConfig
