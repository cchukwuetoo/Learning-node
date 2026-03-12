const http = require('http')
const port = process.argv[2]
const server = http.createServer(function (req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`)
    const isoTIme = url.searchParams.get('iso')
    const date = new Date(isoTIme)
    let result;
    if (url.pathname === '/api/parsetime') {
        result = {
            hour: date.getHours(),
            minute: date.getMinutes(),
            second: date.getSeconds()
        }
    } else if (url.pathname === '/api/unixtime') {
        result = {
            unixtime: date.getTime()
        }
    } else {
        res.writeHead(404)
        return res.end('Not found')
    }
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(result))
})
server.listen(port)