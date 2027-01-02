/**
 * The task for serving the artifacts locally.
 * Refer to https://github.com/gruntjs/grunt-contrib-connect
 * @param {IGrunt} grunt
 */
module.exports = function (grunt) {
  grunt.loadNpmTasks("grunt-contrib-connect");

  var config = {
    server: {
      options: {
        base: "<%= distPath %>",
        // The default is 0.0.0.0, which exposes the server to the network
        hostname: "localhost",
        port: 8000,
        useAvailablePort: true,
        livereload: true,
      },
    },
  };

  grunt.config("connect", config);
};
