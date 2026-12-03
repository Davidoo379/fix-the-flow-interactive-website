
const { DateTime } = require("luxon");

module.exports = function (eleventyConfig) {

    eleventyConfig.addPassthroughCopy('./src/styles');
    eleventyConfig.addPassthroughCopy('./src/assets');
    eleventyConfig.addPassthroughCopy('./src/scripts');

    eleventyConfig.addFilter("dayDate", (value) => {
        const dt = value instanceof Date
            ? DateTime.fromJSDate(value)
            : DateTime.fromISO(value);
        return dt.toLocaleString(DateTime.DATE_MED);
    });
    eleventyConfig.addFilter("kebab", (str) => {
        return String(str)
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")   // any run of non-alphanumerics becomes one hyphen
            .replace(/^-+|-+$/g, "");      // strip leading/trailing hyphens
    });

    return {
        pathPrefix: "/fix-the-flow-interactive-website/",

        dir: {
            input: "src",
            output: "public"
        }
    };
}
