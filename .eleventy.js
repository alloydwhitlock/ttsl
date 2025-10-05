module.exports = function(eleventyConfig) {
  // Passthrough copy for CSS
  eleventyConfig.addPassthroughCopy("src/css");
  
  // Passthrough copy for images
  eleventyConfig.addPassthroughCopy("src/images");
  
  // Passthrough copy for CNAME (GitHub Pages custom domain)
  eleventyConfig.addPassthroughCopy("CNAME");

  return {
    // Set up Nunjucks as template engine
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    
    // Configure input/output directories
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes"
    }
  };
};

