
const http = require('http');

const server = http.createServer((req, res) => {
    // Home page
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Welcome to My Home Page!</h1>
            <p>Name: Marc Angelo Yapit</p>
            <p>Section:  BSIT - A</p>
        `);
    }

    // About page
    else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>About Me</h1>
            <p>Hello! My name is Marc Angelo Yapit.
            I am a student learning Node.js and web development.
            I enjoy learning programming and creating projects.</p>
        `);
    }

    // Contact page
    else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Contact Me</h1>
            <p>Email: marcangeloyapit10@gmail.com</p>
            <p>Thank you for visiting my website!</p>
        `);
    }

    // 404 Page Not Found
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Page not found</h1>');
    }
});

// Start the server
const PORT = 8000;

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
