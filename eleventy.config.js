export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addCollection("texts", (c) =>
    c.getFilteredByGlob("src/arkhiv/teksty/*.md").sort((a, b) =>
      (a.data.author || "").localeCompare(b.data.author || "", "uk")));
  eleventyConfig.addCollection("news", (c) =>
    c.getFilteredByGlob("src/novyny/*.md").sort((a, b) => b.date - a.date));
  eleventyConfig.addFilter("uaDate", (d) =>
    new Date(d).toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" }));
  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
  };
}
