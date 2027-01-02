/**
 * The entry for Grunt task runner.
 * @param {IGrunt} grunt
 */
module.exports = function (grunt) {
  grunt.initConfig({
    pkg: grunt.file.readJSON("package.json"),
  });

  // Register tasks
  grunt.loadTasks("tasks");

  // Run standalone concat tasks
  grunt.registerTask("concat-js-only", ["concat:js"]);
  grunt.registerTask("concat-css-only", ["concat:css"]);

  // Rebuild one kind of source at a time, used by the watch task
  grunt.registerTask("build-html", ["pug", "string-replace"]);
  grunt.registerTask("build-coffee", ["coffee", "string-replace"]);
  grunt.registerTask("build-js", [
    "concat:js",
    "string-replace",
    "jshint",
    "uglify",
  ]);
  grunt.registerTask("build-css", ["concat:css", "sass", "less", "cssmin"]);

  grunt.registerTask("default", [
    "clean",
    "pug",
    "coffee",
    "concat",
    "string-replace",
    "jshint",
    "sass",
    "less",
    "cssmin",
    "uglify",
    "copy",
    "compress",
    "size",
  ]);

  // Build everything, then serve it and reload the browser on changes
  grunt.registerTask("serve", ["default", "connect", "watch"]);

  grunt.log.writeln(grunt.config.get("welcomeMessage"));
};
