# Mini Web Browser Proxy

A server-mediated mini web browser that provides a sandboxed, reader-first browsing experience. Access public web content through a controlled interface without iframes or direct embedding.

## Features

- **Server-Mediated Viewing**: Fetches and processes web content server-side to avoid browser restrictions.
- **URL Rewriting**: Automatically rewrites links and resources to work through the proxy.
- **Content Sanitization**: Removes scripts for safety.
- **Integrated Search**: Search the web using DuckDuckGo.
- **Responsive Design**: Works on desktop and mobile devices.
- **Universal Access**: No installation required; runs in any modern browser.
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