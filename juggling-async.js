const http = require('http');
    
const urls = [                          
  process.argv[2],
  process.argv[3],
  process.argv[4]
];
const results = [];
let completeCount = 0;

urls.forEach((url, index) => {
    http.get(url, (response) => {
        response.setEncoding('utf8');
        let data = '';
        response.on('data', (chunk) => {
            data += chunk;
        })
        response.on('end', () => {
            results[index] = data;
            completeCount++;
            if (completeCount === urls.length) {
                results.forEach(result => console.log(result));
            }
        })
    })
})

