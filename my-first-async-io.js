const fs = require('fs');
const contentBuffered = fs.readFile(process.argv[2], (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  const contentString = data.toString();
  const contentArray = contentString.split('\n');
  const numberOfLines = contentArray.length - 1;
  console.log(numberOfLines);
});