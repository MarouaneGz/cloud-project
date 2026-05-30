import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';

const app = express();
const PORT = process.env.PORT || 3000;

const ROOT_DIR = process.cwd();

app.use(express.static(path.join(ROOT_DIR, 'public')));

app.get('/', (req: Request, res: Response) => {
    const htmlPath = path.join(ROOT_DIR, 'views', 'index.html');
    
    fs.readFile(htmlPath, 'utf8', (err, htmlContent) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Server Error: HTML bestand kon niet worden geladen.');
        }

        const liveTime = new Date().toLocaleString('nl-BE');

        const renderedHtml = htmlContent.replace('{{SERVER_TIME}}', liveTime);

        res.send(renderedHtml);
    });
});

app.listen(PORT, () => console.log(`Server draait op poort ${PORT}`));