const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const url = require('url');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/proxy', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) {
        return res.status(400).send('URL parameter required');
    }

    try {
        const response = await axios.get(targetUrl, {
            responseType: 'arraybuffer',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        if (response.headers['content-type'] && response.headers['content-type'].includes('text/html')) {
            const $ = cheerio.load(response.data.toString());
            // Remove scripts for safety
            $('script').remove();
            // Rewrite links
            $('a[href]').each((i, elem) => {
                const href = $(elem).attr('href');
                if (href) {
                    const absoluteUrl = url.resolve(targetUrl, href);
                    $(elem).attr('href', '/proxy?url=' + encodeURIComponent(absoluteUrl));
                }
            });
            // Rewrite images
            $('img[src]').each((i, elem) => {
                const src = $(elem).attr('src');
                if (src) {
                    const absoluteUrl = url.resolve(targetUrl, src);
                    $(elem).attr('src', '/proxy?url=' + encodeURIComponent(absoluteUrl));
                }
            });
            // Rewrite links (css)
            $('link[href]').each((i, elem) => {
                const href = $(elem).attr('href');
                if (href) {
                    const absoluteUrl = url.resolve(targetUrl, href);
                    $(elem).attr('href', '/proxy?url=' + encodeURIComponent(absoluteUrl));
                }
            });
            res.set('Content-Type', 'text/html');
            res.send($.html());
        } else {
            res.set('Content-Type', response.headers['content-type'] || 'application/octet-stream');
            res.send(response.data);
        }
    } catch (error) {
        res.status(500).send('Error fetching: ' + error.message);
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
});