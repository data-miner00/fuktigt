/**
 * The task for watching Grunt project files.
 * Refer to https://github.com/gruntjs/grunt-contrib-watch
 * @param {IGrunt} grunt
 */
module.exports = function (grunt) {
  grunt.loadNpmTasks("grunt-contrib-watch");

  var config = {
    html: {
      files: ["<%= srcPath %>/*.pug"],
      tasks: ["build-html"],
    },
    coffee: {
      files: ["<%= srcPath %>/*.coffee"],
      tasks: ["build-coffee"],
    },
    js: {
      files: ["<%= srcPath %>/*.js"],
      tasks: ["build-js"],
    },
    css: {
      files: ["<%= srcPath %>/styles/**/*.{css,less,sass,scss}"],
      tasks: ["build-css"],
    },
    livereload: {
      options: {
        livereload: true,
      },
      files: [
        "<%= distPath %>/index.html",
        "<%= distPath %>/util.js",
        "<%= distPath %>/app.min.js",
        "<%= distPath %>/styles.min.css",
      ],
    },
  };

  grunt.config("watch", config);
};
