
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
const token = jwt.sign({ id: '682f714370f112844249696a', role: '682b6ee9c887ce4286a54af0' }, JWT_SECRET, {
      expiresIn: '1d',
    });
console.log(token);