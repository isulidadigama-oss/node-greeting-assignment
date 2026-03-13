const http = require('http');
const querystring = require('querystring');
const fs = require('fs');    
const path = require('path');

let storedUserName = '';

const server = http.createServer((req, res) => {
    
    if (req.method === 'GET' && req.url === '/') {
        const filePath = path.join(__dirname, 'index.html');
        
        fs.readFile(filePath, 'utf8', (err, content) => {
            if (err) {
                res.writeHead(500); 
                res.end('Error loading index.html');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content);
        });
    }


    else if (req.method === 'POST' && req.url === '/submit-name') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const parsedBody = querystring.parse(body);
            
            storedUserName = parsedBody.username;

            res.writeHead(302, { 'Location': '/greeting' });
            res.end();
        });
    }

    else if (req.method === 'GET' && req.url === '/greeting') {
        const filePath = path.join(__dirname, 'greeting.html');
        
        fs.readFile(filePath, 'utf8', (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading greeting.html');
                return;
            }
            
            const updatedContent = content.replace('{{USERNAME}}', storedUserName);

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(updatedContent);
        });
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Page Not Found');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running! Open http://localhost:${PORT}`);
});