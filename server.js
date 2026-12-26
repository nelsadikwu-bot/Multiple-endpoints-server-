
const http = require("http");

// Create the server
const server = http.createServer((req, res) => {

    // Home endpoint
    if (req.url === "/home") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to the Home Page");

    }

    // Contact endpoint
    else if (req.url === "/contact-us") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to the Contact Us Page");

    }

    // About endpoint
    else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to the About Page");

    }

    // If the endpoint does not exist
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 - Page Not Found");
    }

});

// Set the port
const PORT = 3000;

// Start the server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
