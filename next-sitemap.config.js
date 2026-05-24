const siteUrl = "https://www.ostello.co.in/";
module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  sitemapSize: 7000,
  priority: 0.9,
  exclude: [
    "/profile/*",
    "/caller-dashboard/*",
    "/super-admin/*",
    "/admin-dashboard/*",
    "/remove-account/*",
    "/profile",
    "/caller-dashboard",
    "/admin-dashboard",
    "/search",
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        disallow: [
          "/cgi-bin/",
          "/profile",
          "/caller-dashboard",
          "/admin-dashboard",
          "/search",
        ],
      },
      {
        userAgent: "Googlebot",
        disallow: "", // Explicitly allows Googlebot
      },
      {
        userAgent: "googlebot-image",
        disallow: "", // Explicitly allows image crawling
      },
      {
        userAgent: "googlebot-mobile",
        disallow: "", // Explicitly allows mobile crawling
      },
      {
        userAgent: "*",
        allow: "/", // Explicitly allows all other bots
      },
    ],
    additionalSitemaps: [
      `${siteUrl}sitemap.xml`,
      `${siteUrl}server-sitemap.xml`,
    ],
  },
  outDir: "./public", // Output directory for robots.txt and sitemap
};
