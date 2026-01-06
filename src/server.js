import { createServer } from 'http';
import app from './app.js';

const port = process.env.PORT || 4000;

createServer(app).listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
