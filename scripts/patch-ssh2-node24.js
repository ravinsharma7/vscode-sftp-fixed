'use strict';

const fs = require('fs');
const path = require('path');

const sftpPath = path.join(
  __dirname,
  '..',
  'node_modules',
  'ssh2',
  'lib',
  'protocol',
  'SFTP.js'
);

const oldImport = "const { inherits, isDate } = require('util');";
const newImport = [
  "const { inherits } = require('util');",
  "const { isDate } = require('util/types');"
].join('\n');

if (!fs.existsSync(sftpPath)) {
  process.exit(0);
}

const source = fs.readFileSync(sftpPath, 'utf8');

if (source.includes(newImport)) {
  process.exit(0);
}

if (!source.includes(oldImport)) {
  throw new Error('ssh2 SFTP.js import shape changed; node24 patch was not applied');
}

fs.writeFileSync(sftpPath, source.replace(oldImport, newImport));
