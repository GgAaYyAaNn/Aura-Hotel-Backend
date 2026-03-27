import http from 'http';

const postData = JSON.stringify({
  email: 'oshan@gmail.com',
  password: 'somepassword'
});

const options = {
  hostname: '127.0.0.1',
  port: 5000,
  path: '/api/users/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('BODY_START:', body.substring(0, 500));
    console.log('BODY_END:', body.substring(body.length - 500));
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.error(`ERROR: ${e.message}`);
});

req.write(postData);
req.end();
