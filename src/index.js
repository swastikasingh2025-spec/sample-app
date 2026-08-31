const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My Docker App</title>
        </head>
        <body>
            <h1>Welcome to Swastika's M3 Docker App!</h1>
            <p>This application is running inside a Docker container.</p>
        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
