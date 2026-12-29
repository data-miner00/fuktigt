/**
 * The task for running tests with the Node.js test runner.
 * @param {IGrunt} grunt
 */
module.exports = function (grunt) {
  grunt.registerTask("test", function () {
    var done = this.async();
    grunt.util.spawn(
      { cmd: process.execPath, args: ["--test"], opts: { stdio: "inherit" } },
      function (error) {
        done(!error);
      },
    );
  });
};
