export default function (eleventyConfig) {
  // Global site data
  const now = new Date();
  eleventyConfig.addGlobalData("site.lastModified", now.toISOString());

  // Passthrough copy
  eleventyConfig.addPassthroughCopy("src/assets/images");
  eleventyConfig.addPassthroughCopy("src/assets/js/script.js");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // Watch targets for development
  eleventyConfig.addWatchTarget("src/assets/css/input.css");
  eleventyConfig.addWatchTarget("src/assets/js/");

  // Config
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_includes/layouts",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html", "xml"],
  };
}
