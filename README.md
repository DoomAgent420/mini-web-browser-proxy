# Mini Web Browser Proxy

A server-mediated mini web browser delivered as a web application. It uses a Node.js HTTP server to fetch and process web content, providing a sandboxed, reader-first browsing experience.

## Features

- Browser-like interface served from the domain
- Server-side content fetching and processing
- URL rewriting to avoid cross-origin issues
- Content sanitization (scripts removed for safety)
- Proxy for images, CSS, and other resources

## Installation

1. Clone or download the project.
2. Run `npm install` to install dependencies.

## Running

- Run `npm start` to start the server on port 3000.
- Open `http://localhost:3000` in your browser.
- Enter a URL and click Load to view the page through the proxy.

## Development

- Use `npm run dev` for development with nodemon.

## Notes

- This is a basic implementation. For production, add HTTPS, authentication, and advanced safety rules.
- Search functionality can be added using a legitimate search API (e.g., Google Custom Search).
- Blocklists and keyword filtering can be implemented in the server.