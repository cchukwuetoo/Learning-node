const mymodule = require('./mymodule');
 mymodule(process.argv[2], process.argv[3], (error, list) => {
    if (error) {
        return callback(error)
    }
    list.forEach(file => console.log(file));
 })