var fs = require("node:fs");
var zlib = require("node:zlib");

/**
 * Format a number of bytes for display.
 * @param {number} bytes
 * @returns The size in B or kB.
 */
function formatSize(bytes) {
  return bytes < 1000 ? bytes + " B" : (bytes / 1000).toFixed(2) + " kB";
}

/**
 * The task for reporting the size of the files that the page loads.
 * @param {IGrunt} grunt
 */
module.exports = function (grunt) {
  var config = [
    { output: "<%= distPath %>/index.html" },
    { output: "<%= distPath %>/util.js" },
    {
      output: "<%= distPath %>/app.min.js",
      raw: ["<%= distPath %>/app.js"],
    },
    {
      output: "<%= distPath %>/styles.min.css",
      raw: [
        "<%= distPath %>/less.css",
        "<%= distPath %>/sass.css",
        "<%= distPath %>/styles.css",
      ],
    },
  ];

  grunt.config("size", config);

  grunt.registerTask("size", "Report the build size.", function () {
    var entries = grunt.config.get("size");
    var missing = entries
      .flatMap((entry) => [entry.output].concat(entry.raw || []))
      .filter((file) => !grunt.file.exists(file));

    if (missing.length > 0) {
      grunt.log.error("Missing " + missing.join(", ") + ". Run grunt first.");
      return false;
    }

    var total = { raw: 0, output: 0, gzip: 0 };
    var rows = entries.map((entry) => {
      var content = fs.readFileSync(entry.output);
      var output = content.length;
      var raw = entry.raw
        ? entry.raw.reduce((sum, file) => sum + fs.statSync(file).size, 0)
        : output;
      var gzip = zlib.gzipSync(content).length;

      total.raw += raw;
      total.output += output;
      total.gzip += gzip;

      return [
        entry.output,
        formatSize(raw),
        entry.raw ? formatSize(output) : "-",
        formatSize(gzip),
      ];
    });

    var table = [["File", "Raw", "Minified", "Gzipped"]].concat(rows, [
      [
        "Total",
        formatSize(total.raw),
        formatSize(total.output),
        formatSize(total.gzip),
      ],
    ]);
    var nameWidth = Math.max(...table.map((row) => row[0].length));

    table.forEach((row, index) => {
      // Pad before coloring, because color codes count towards the length
      var name = row[0].padEnd(nameWidth);
      var [raw, minified, gzip] = row
        .slice(1)
        .map((size) => size.padStart(11));
      var line;

      if (index === 0) {
        line = (name + raw + minified + gzip).grey;
      } else if (index === table.length - 1) {
        line = (name + raw + minified).bold + gzip.green.bold;
      } else {
        line = name.cyan + raw + minified.yellow + gzip.green;
      }

      grunt.log.writeln(line);
    });
  });
};
