const fs = require('fs');
const path = require('path');
const dir = fs.readdir(process.argv[2], (error, list) => {
    if (error) {
        console.log(error);
    }
    const filteredList = list.filter(file => path.extname(file) === '.' + process.argv[3]);
    filteredList.forEach(file => console.log(file));
})