import express from 'express';

const app = express();

let students = [
  { id: 1, name: 'John', age: 20 },
  { id: 2, name: 'Jane', age: 21 },
  { id: 3, name: 'Jim', age: 22 },
  { id: 4, name: 'nimrod', age: 29 },
];


app.get('/students', (req, res) => {
  res.json(students);
});

app.get('/students/:id', (req, res) => {
  const student = students.find(student => student.id === parseInt(req.params.id));
  res.json(student);
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
