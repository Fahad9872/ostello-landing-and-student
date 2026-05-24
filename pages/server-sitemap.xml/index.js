import axios from "axios";
import { getServerSideSitemap } from "next-sitemap";
import { host } from "../../utils/constant";

export const getServerSideProps = async (ctx) => {
  const instituteData = await axios.get(`${host}/institute?nolimit=true`);
  const metaData = await axios.get(`${host}/meta?nolimit=true`);
  const topLocationData = await axios.get(`${host}/locations?nolimit=true`);
  const blogsData = await axios.get(`${host}/blog?adminBlogsOnly=true`);

  // Generate sitemaps for each type of data
  const blogsSitemaps = blogsData?.data?.message?.map((item) => ({
    loc: `https://www.ostello.co.in/blogs/${item?.slugurl.toString()}`,
    lastmod: new Date().toISOString(),
    changefreq: "daily",
    priority: 0.9,
  }));

  const metaSitemaps = metaData?.data?.message?.map((item) => ({
    loc: `https://www.ostello.co.in/${item?.url.toString()}`,
    lastmod: new Date().toISOString(),
    changefreq: "daily",
    priority: 0.9,
  }));

  const topLocationSitemaps = topLocationData?.data?.message?.map((item) => ({
    loc: `https://www.ostello.co.in/search/${item?.slugurl.toString()}`,
    lastmod: new Date().toISOString(),
    changefreq: "daily",
    priority: 0.9,
  }));

  // Combine all sitemap fields
  let fields = [...metaSitemaps, ...topLocationSitemaps, ...blogsSitemaps];

  // Exclude  `/profile`, and `/caller-dashboard`
  fields = fields.filter(
    (field) =>
      !field.loc.startsWith("https://www.ostello.co.in/profile") &&
      !field.loc.startsWith("https://www.ostello.co.in/caller-dashboard")
  );

  return getServerSideSitemap(ctx, fields);
};

export default function Sitemap() {}
