import morgan from 'morgan';
import fs from 'fs';
import path from 'path';

const logDir = path.resolve('logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);
const logStream = fs.createWriteStream(path.resolve(logDir, 'access.log'), { flags: 'a' });
export default morgan('combined', { stream: logStream });
