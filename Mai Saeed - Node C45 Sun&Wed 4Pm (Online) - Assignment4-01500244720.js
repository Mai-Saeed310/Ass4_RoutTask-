const fs = require ("node:fs");
const path = require ("node:path");
const express = require ("express");

const port = 3000 ; 

// create server 
const app = express(); 

// middleware (conver json to object)
app.use(express.json());

// absolute path
const usersFile = path.resolve("data.json");

// Helper function read data from the file 
function readFile() {
    try {
        const data = fs.readFileSync(usersFile, { encoding: "utf-8" });
        return JSON.parse(data);
    } catch (error) {
        throw error;
    }
}

// Helper function write data in the file 
function writeFile(data) {
    try {
        fs.writeFileSync(usersFile, JSON.stringify(data)); 
    } catch (error) {
        throw error;
    }
}

// GET users 
app.get("/user",(req,res)=>{
try {
        const data = readFile();
        res.status(200).send(data);
    } catch (error) {
        res.status(500).send(error);
    }
        
}); 

// GET by name
app.get("/user/getByName", (req, res) => {
    try {
        const data = readFile();
        for (const value of data) {
            if (value.name === req.query.name) {
                return res.status(200).send(value);
            }
        }
        return res.status(404).send("user not found");

    } catch (error) {
        return res.status(500).send(error.message);
    }
});

// GET filter
app.get("/user/filter",(req,res,next)=>{
try {
        const data = readFile(); 
        const newArray= data.filter ((user)=>{
        return user.age > Number (req.query.minAge) ;
        });
        if (newArray.length === 0) {
            return res.status(404).send("user not found");
        }

        return res.status(200).send(newArray);

    } catch (error) {
        return res.status(500).send(error.message);
    }
}); 

// GET by id
app.get("/user/:id",(req,res,next)=>{
        try {
        const data = readFile(); 

        for (const value of data) {
            if (value.id == req.params.id) {
                return res.status(200).send(value);
            }
        }

        return res.status(404).send("user not found");

    } catch (error) {
        return res.status(500).send(error.message);
    }
}); 

// DELETE user  
app.delete("/user/:id", (req, res) => {
    try {
        const data = readFile(); 

        const userIndex = data.findIndex ((user)=>{ 
        return user.id === Number(req.params.id); 
       }); 

      if (userIndex === -1) { 
        return res.status(404).send("user not found");
      }

        data.splice(userIndex, 1);
        writeFile(data);
        return res.status(200).send("user successfully deleted");

    } catch (error) {
        return res.status(500).send(error.message);
    }
});


// POST user  
app.post("/user", (req, res) => {
    try {
        const data = readFile(); 

        const userExist = data.find((user)=>{
             return user.email === req.body.email ; 
        });

        if (userExist) {
            return res.status(409).send("user already exist");
        }

        const newUser = {
            id: data.length > 0 ? data[data.length - 1].id + 1 : 1,
            name: req.body.name,
            age: Number(req.body.age),
            email: req.body.email
        };

        data.push(newUser);
        writeFile(data);

        return res.status(201).send("user successfully added");

    } catch (error) {
        return res.status(500).send(error.message);
    }
});

// PATCH user  
app.patch("/user/:id", (req, res) => {
    try {
        const data = readFile(); 
        const userIndex = data.findIndex((user)=>{ 
              return user.id === Number(req.params.id) 
        });

        if (userIndex === -1) {
            return res.status(404).send("user not found");
        }

        data[userIndex] = { ...data[userIndex], ...req.body };

        writeFile(data);

        return res.status(200).send("user successfully updated");

    } catch (error) {
        return res.status(500).send(error.message);
    }
});

app.listen(port, ()=>{console.log (`server is runing on ${port}`)});