const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/welcome", (req, res) => {

const username = req.query.username;

res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Welcome</title>

<style>

body{
    font-family: Arial, sans-serif;
    background: linear-gradient(120deg, #4facfe, #00f2fe);
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    margin:0;
}

.card{
    background:white;
    padding:35px;
    border-radius:10px;
    box-shadow:0 8px 20px rgba(0,0,0,0.2);
    text-align:center;
    width:300px;
}

h2{
    margin-bottom:15px;
    color:#333;
}

button{
    margin-top:20px;
    padding:10px;
    width:100%;
    border:none;
    background:#4facfe;
    color:white;
    border-radius:5px;
    cursor:pointer;
    font-size:15px;
}

button:hover{
    background:#2f8df7;
}

</style>
</head>

<body>

<div class="card">
<h2>Welcome ${username}</h2>

<button onclick="window.location.href='/'">
Go Back
</button>

</div>

</body>
</html>
`);
});

app.listen(3001, () => {
console.log("Server running on http://localhost:3001");
});