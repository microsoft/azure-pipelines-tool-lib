var path = require('path');
var ncp = require('child_process');

var fail = function(message) {
    console.error('ERROR: ' + message);
    process.exit(1);
}
exports.fail = fail;

var run = function(cl, inheritStreams, noHeader) {
    if (!noHeader) {
        console.log();
        console.log('> ' + cl);
    }

    var options = {
        stdio: inheritStreams ? 'inherit' : 'pipe'
    };
    var output;
    try {
        output = ncp.execSync(cl, options);
    } catch (err) {
        if (!inheritStreams) {
            console.error(err.output ? err.output.toString() : err.message);
        }

        process.exit(1);
    }

    return (output || '').toString().trim();
}
exports.run = run;

var addPath = function(directory) {
    var existing = process.env['PATH'];
    if (existing) {
        process.env['PATH'] = directory + path.delimiter + existing;
    } else {
        process.env['PATH'] = directory;
    }
}
exports.addPath = addPath;