const express = require('express');
const request = require('request');
var cors = require('cors')
const app = express();

app.use(cors())

app.get('/response', (req, res) => {
    const { email } = req.query;
    const token = req.headers['authorization'] || req.headers['Authorization'];
    if (!token) {
        return res.status(401).send('Unauthorized: Missing or invalid Authorization header');
    }

    const url = `https://internal-staging.gendergp.com/submissions?email=${email}`;
    const options = {
        url,
        headers: {
            'Authorization': `Bearer ${token}`
        }
    };
    req.pipe(request(options)).pipe(res);
});

app.listen(3002, () => {
    console.log('Proxy server running on port 3002');
});
