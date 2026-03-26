const express = require("express");
const app = express();

app.use(express.json());


let users = [
  { id: 1, name: "Ravi", email: "ravi@gmail.com", age: 22 },
  { id: 2, name: "Varma", email: "varma@gmail.com", age: 24 },
];


const generateId = () => {
  return users.length ? users[users.length - 1].id + 1 : 1;
};



app.get("/users", (req, res) => {
  let { search, sort, order } = req.query;

  let result = [...users];

  
  if (search) {
    result = result.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  
  if (sort) {
    result.sort((a, b) => {
      if (order === "desc") {
        return a[sort] < b[sort] ? 1 : -1;
      }
      return a[sort] > b[sort] ? 1 : -1;
    });
  }

  res.json(result);
});



app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});


app.post("/users", (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newUser = {
    id: generateId(),
    name,
    email,
    age
  };

  users.push(newUser);

  res.status(201).json(newUser);
});



app.put("/users/:id", (req, res) => {
  const userIndex = users.findIndex(u => u.id == req.params.id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email, age } = req.body;

  users[userIndex] = {
    ...users[userIndex],
    name: name || users[userIndex].name,
    email: email || users[userIndex].email,
    age: age || users[userIndex].age,
  };

  res.json(users[userIndex]);
});


app.delete("/users/:id", (req, res) => {
  const userIndex = users.findIndex(u => u.id == req.params.id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deletedUser = users.splice(userIndex, 1);

  res.json({ message: "User deleted", user: deletedUser[0] });
});



const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});