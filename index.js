const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require("fs");

const app = express();

// middleware
app.use(express.json());

app.route('/api/users')
.get((req, res) => {
    res.json(users);
});

// get only names
app.get('/users', (req, res) => {
    let name = users.map(user => user.first_name);
    return res.json(name);
});

// get user by id
app.get('/users/:id', (req, res) => {
    let id = Number(req.params.id);
    let details = users.find(user => user.id === id);
    return res.json(details);
});

// POST (add user)
app.post('/api/users', (req, res) => {
    const newUser = { id: users.length + 1, ...req.body };
    users.push(newUser);

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        if (err) {
            console.log(err);
            return res.json({ status: "error saving user" });
        }
        res.json({ status: "user added", user: newUser });
    });
});

// PATCH (update user)
app.patch("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const updates = req.body;

    let index = users.findIndex(user => user.id === id);

    if (index !== -1) {
        users[index] = { ...users[index], ...updates };

        fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
            if (err) {
                console.log(err);
                return res.json({ status: "error updating user" });
            }

            res.json({ status: "user updated", user: users[index] });
        });

    } else {
        res.status(404).json({ status: "USER NOT FOUND" });
    }
});


app.delete("/api/user/:id",(req,res)=>{
    const id = Number(req.params.id);
    let index=users.findIndex(user=>user.id===id)
    if(index!==-1)
    users.splice(index,1)
    else {
        res.json({Status:"NO user found"})
    }

    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err)=>{
        if(err){
            res.json({status:"Error deleting user"})
        }
        else{
            res.json({status:"Deleted the user"})
        }
    })
})

app.listen(8000, () => console.log("server started"));