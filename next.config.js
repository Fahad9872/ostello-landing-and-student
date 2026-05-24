/** @type {import('next').NextConfig} */

const nextConfig = async () => {
  const withBundleAnalyzer = (await import("@next/bundle-analyzer")).default({
    enabled: process.env.ANALYZE === "true",
  });

  const appStoreURL = "https://apps.apple.com/in/app/ostello/id6451157739";
  const playStoreURL =
    "https://play.google.com/store/apps/details?id=com.ostello.mentors.mentorify&hl=en_IN";

  // Helper function to generate mobile redirects
  const generateMobileRedirects = (paths) => {
    const redirects = [];
    paths.forEach((path) => {
      // Android
      redirects.push({
        source: path,
        has: [{ type: "header", key: "user-agent", value: ".*Android.*" }],
        destination: playStoreURL,
        permanent: false,
      });

      // iOS
      redirects.push({
        source: path,
        has: [
          {
            type: "header",
            key: "user-agent",
            value: ".*(iPhone|iPad|iPod).*",
          },
        ],
        destination: appStoreURL,
        permanent: false,
      });

      // Mac
      redirects.push({
        source: path,
        has: [{ type: "header", key: "user-agent", value: ".*Macintosh.*" }],
        destination: appStoreURL,
        permanent: false,
      });

      // Windows
      redirects.push({
        source: path,
        has: [{ type: "header", key: "user-agent", value: ".*Windows NT.*" }],
        destination: playStoreURL,
        permanent: false,
      });
    });
    return redirects;
  };

  return withBundleAnalyzer({
    compiler: {
      // removeConsole: {
      //   exclude: ["error", "info", "logs", "warnings"],
      // },
    },
    optimization: {
      usedExports: true,
      minimize: true,
    },
    unstable_runtimeJS: false,
    swcMinify: true,
    compress: true,

    eslint: { ignoreDuringBuilds: true },
    pwa: { dest: "public" },
    future: { webpack5: true },
    experimental: {
      optimizeFonts: true,
      middleware: true,
      optimizePackageImports: [
        "mixpanel-browser",
        "lucide-react",
        "react-icons",
      ],
    },

    async headers() {
      return [
        {
          source: "/_next/static/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        // 2. Target Static Assets in the 'public' folder (images, fonts, etc.)
        {
          source: "/:all*(svg|jpg|png|webp|ico|woff2)",
          locale: false,
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, must-revalidate",
            },
          ],
        },
        // 3. Handle specific JSON files for deep linking
        {
          source: "/apple-app-site-association",
          headers: [{ key: "Content-Type", value: "application/json" }],
        },
        // 4. Fallback for all other pages (set to short cache or no-cache)
        {
          source: "/(.*)",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=0, must-revalidate",
            },
          ],
        },
      ];
    },

    reactStrictMode: false,
    staticPageGenerationTimeout: 10000,

    images: {
      // FIX: Added the missing hostnames for your company logos
      remotePatterns: [
        { protocol: "https", hostname: "cdn.ostello.co.in" },
        { protocol: "https", hostname: "upload.wikimedia.org" },
        { protocol: "https", hostname: "vectorseek.com" },
        { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      ],
      deviceSizes: [320, 420, 768, 1024, 1200],
      imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
      formats: ["image/webp", "image/avif"], // Prefer modern formats
    },

    webpack: (config, { isServer }) => {
      config.experiments = { ...config.experiments, topLevelAwait: true };
      if (!isServer) {
        config.optimization.splitChunks.cacheGroups = {
          ...config.optimization.splitChunks.cacheGroups,
          styles: {
            name: "styles",
            test: /\.css$/,
            chunks: "all",
            enforce: true,
          },
        };
      }
      return config;
    },

    redirects: async () => {
      const mobilePaths = [
        "/shorts",
        "/freecourse",
        "/Explore",
        "/institute",
        "/home",
        "/book-session",
        "/plan/:path*", // 👈 ADD THIS LINE
      ];

      return [
        // Mobile redirects for app / store
        ...generateMobileRedirects(mobilePaths),

        // === Keep all your existing detailed redirects below ===
        // (Copy-paste all your old /shorts, /freecourse, /Explore, /institute, /home redirects if needed)
        // This ensures nothing is removed, just that the above generator handles main mobile paths cleanly

        // === Permanent SEO Redirects (UNCHANGED) ===
        {
          source: "/search/top-locations/:toplocation*",
          destination: "/search/:toplocation*",
          permanent: true,
        },
        {
          source: "/search/Jungpura",
          destination: "/search/Jangpura",
          permanent: true,
        },
        {
          source: "/institute/friends-tuition-center",
          destination: "/institute/friends-tuition-centre",
          permanent: true,
        },
        // Include oldPageRedirectRules
        ...oldPageRedirectRules(),
      ];
    },
  });
};

module.exports = nextConfig;

// Old page redirects
function oldPageRedirectRules() {
  const inValidUrls = [
    // --- New URLs to Redirect to 404 ---
    "/merchant-landing",
    "/remove-account",
    "/search/delhi",
    "/institute/i-quest",
    "/institute/wagish-study-campus",
    "/search/south-extension",
    "/institute/paathshaala",
    "/search/azad-nagar",
    "/institute/mentor-language-institute",
    "/search/sarita-vihar",
    "/search/saket",
    "/institute/target-point",
    "/institute/american-institute-of-foreign-languages",
    "/institute/scholars-academy",

    // --- Existing Redirects ---
    "/search/RecommendedCard",
    "/student-sign-in",
    "/institute/Bhavna_Gambhir_Commerce_Classes_/60d4a5c91aa2c37d2a257a14",
    "/institute/60366db64eaf3b077cb2efc5",
    "/ostello-blogs-single/60d1d20b1aa2c37d2a2579f4",
    "/course/carter,-farrell-and-connelly",
    "/institute/Neptune_Computer_Education_Institute_/60d9d9501aa2c37d2a257a3d",
    "/www.ostello.co.in",
    "/institute/roshan-jose-institute/course/history-&-geography",
    "/institute/60f955257da10e17e03369c9",
    "/institute/BrainCentre/60f575877da10e17e0336973",
    "/institute/60d34bc31aa2c37d2a257a08",
    "/institute/BRAINY_AND_BRIGHT/60b9dfa77ddee90b1a292224",
    "/institute/5f926bdd8a6bd31f634942dc",
    "/institute/5f944a288a6bd31f634942eb",
    "/institute/Essence_Point/60dad7bf1aa2c37d2a257a47",
    "/institute/5f69dc89ffb0e467494bed5e",
    "/ostello-blogs-single/60d1d20c1aa2c37d2a2579f6",
    "/institute/The_legal_ocean_/6103f7767da10e17e0336a11",
    "/ostello-blogs-single/Top_5_Bsc_colleges_in_Delhi/610a086b7da10e17e0336a24",
    "/institute/60e07dc81aa2c37d2a257a91",
    "/ostello-blogs-single/BCA_Colleges_in_Delhi/6103b25d7da10e17e0336a0e",
    "/institute/Neptune_Computer_Education_Institute_/60ceb6971aa2c37d2a2579dc",
    "/institute/Edubase_Coaching_Centre_/616064da8e3c8c4ab05add82",
    "/institute/Mahendra/60dd79871aa2c37d2a257a64",
    "/institute/Aurum_smart_classes/60ae1cd37ddee90b1a2921ee",
    "/institute/Fluent_India_English_Classes/6065dba9bba8c50aac081d5e",
    "/course/political-science",
    "/institute/react-institute",
    "/institute/60d1acf31aa2c37d2a2579ec",
    "/ostello-blogs-single/60daf4541aa2c37d2a257a4d",
    "/institute/60967eba8c75c308fb5dd701",
    "/institute/STARMINDS_EDUCATIONS/60f68af97da10e17e0336989",
    "/institute/roshan-jose-institute/course/political-science",
    "/ostello-blogs-single/Education's_Importance_in_Life/60e7b0111aa2c37d2a257ae7",
    "/institute/60e55db91aa2c37d2a257acc",
    "/ostello-blogs-single/60e7f6db1aa2c37d2a257aed",
    "/institute/60e312351aa2c37d2a257aad",
    "/institute/60d1d1931aa2c37d2a2579f3",
    "/ostello-blog",
    "/institute/60e053791aa2c37d2a257a8d",
    "/institute/60bf36867065c579cac663",
  ];
  return inValidUrls.map((url) => ({
    source: url,
    destination: "/",
    permanent: true,
  }));
}
