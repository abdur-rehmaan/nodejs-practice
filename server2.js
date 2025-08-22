import {createServer} from 'http'
const PORT = 8000;
const users = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Doe'},
    {id: 3, name: 'Huzaifa'}
];

const server = createServer((req, res)=>{
    if (req.url === '/api/users' && req.method === 'GET'){
        res.setHeader('Content-Type' , 'application/json');
        res.write(JSON.stringify(users));
        res.end();

    } else if (req.url.match(/\/api\/users\/([0-9]+)/) && req.method === 'GET'){
        const id = req.url.split('/')[3];
        const user = users.find((user) => user.id === parseInt(id));
        if (user) {
            res.setHeader('Content-Type' , 'application/json');
            res.write(JSON.stringify(user));
            res.end();
        } else {
            res.statusCode = 404;
            res.write(JSON.stringify({message: 'User not found'}));
            res.end();
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);

});