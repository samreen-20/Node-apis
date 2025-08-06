var http = require('http');
var users = require('./user');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });

  const userslist = users.get();

  if (req.url === "/users" && req.method === "GET") {
    return res.end(JSON.stringify(userslist));
  }
else if(req.url==="/login" &&req.method==="POST"){
 
  let login = '';
  req.on('data', chunk => {
    login += chunk;
  });

  req.on('end', () => {
    const loginuser = JSON.parse(login);
    const userslist=users.get();
    const user = userslist.find(e => e.username == loginuser.username);
    if (user&&user.password == loginuser.password) {
      res.end(JSON.stringify("Login successful"));
    } else {
      res.end(JSON.stringify("Invalid credentials"));
    }
  
  });
}
});

const port = 4300;
server.listen(port, () => {
  console.log(`server running on http://localhost:${port}`);
});