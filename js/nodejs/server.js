// const http=require('http');
// const server=http.createServer((req,res)=>{
//     res.end('HEllo from node.js serevr');
// });

// server.listen(3000,()=>{
//     console.log('Server is running at http://localhost:3000/');
// });
const os = require('os');
console.log('OS Platform:', os.platform());
const moment = require('moment');
console.log('Current Date and Time:', moment().format('YYYY-MM-DD HH:mm:ss'));

// const fs = require('fs');
// fs.writeFileSync('student.txt', 'Hello students!');
// console.log(fs.readFileSync('student.txt', 'utf-8'));
// fs.appendFileSync('student.txt', 'This is appended text');
// fs.unlinkSync('student.txt');