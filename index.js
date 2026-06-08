const express = require('express');
const app = express();
const PORT = 3000;







const toys = [
  { id: 1, name: "Toy Car", price: 10 },
  { id: 2, name: "Doll", price: 15 },
  { id: 3, name: "Teddy Bear", price: 20 },
  { id: 4, name: "Robot", price: 25 },
  { id: 5, name: "Puzzle", price: 12 },
  { id: 6, name: "Building Blocks", price: 18 },
  { id: 7, name: "Remote Car", price: 30 },
  { id: 8, name: "Toy Train", price: 22 },
  { id: 9, name: "Action Figure", price: 16 },
  { id: 10, name: "Basketball", price: 14 },
  { id: 11, name: "Football", price: 17 },
  { id: 12, name: "Cricket Bat", price: 28 },
  { id: 13, name: "Skipping Rope", price: 8 },
  { id: 14, name: "Board Game", price: 24 },
  { id: 15, name: "Toy Gun", price: 19 },
  { id: 16, name: "Color Box", price: 11 },
  { id: 17, name: "Water Bottle", price: 9 },
  { id: 18, name: "School Bag", price: 35 },
  { id: 19, name: "Notebook", price: 5 },
  { id: 20, name: "Pen Set", price: 7 },
  { id: 21, name: "Headphones", price: 40 },
  { id: 22, name: "Smart Watch", price: 50 },
  { id: 23, name: "Bluetooth Speaker", price: 45 },
  { id: 24, name: "Keyboard", price: 27 },
  { id: 25, name: "Mouse", price: 13 },
  { id: 26, name: "USB Drive", price: 21 },
  { id: 27, name: "Power Bank", price: 32 },
  { id: 28, name: "Laptop Stand", price: 26 },
  { id: 29, name: "Desk Lamp", price: 23 },
  { id: 30, name: "Gaming Controller", price: 55 }
];

const cars = [
  { id: 1, brand: "Toyota", model: "Camry", price: 25000 },
  { id: 2, brand: "Honda", model: "Civic", price: 20000 },
  { id: 3, brand: "BMW", model: "X5", price: 60000 },
  { id: 4, brand: "Mercedes", model: "C-Class", price: 55000 },
  { id: 5, brand: "Audi", model: "A4", price: 50000 },
  { id: 6, brand: "Hyundai", model: "Elantra", price: 22000 },
  { id: 7, brand: "Kia", model: "Sportage", price: 28000 },
  { id: 8, brand: "Nissan", model: "Altima", price: 24000 },
  { id: 9, brand: "Ford", model: "Mustang", price: 45000 },
  { id: 10, brand: "Chevrolet", model: "Malibu", price: 26000 },
  { id: 11, brand: "Volkswagen", model: "Passat", price: 27000 },
  { id: 12, brand: "Tesla", model: "Model 3", price: 42000 },
  { id: 13, brand: "Lexus", model: "RX 350", price: 52000 },
  { id: 14, brand: "Mazda", model: "CX-5", price: 30000 },
  { id: 15, brand: "Subaru", model: "Outback", price: 32000 },
  { id: 16, brand: "Jeep", model: "Wrangler", price: 40000 },
  { id: 17, brand: "Volvo", model: "XC60", price: 48000 },
  { id: 18, brand: "Porsche", model: "Cayenne", price: 85000 },
  { id: 19, brand: "Ferrari", model: "F8", price: 280000 },
  { id: 20, brand: "Lamborghini", model: "Huracan", price: 300000 },
  { id: 21, brand: "Bugatti", model: "Chiron", price: 3500000 },
  { id: 22, brand: "McLaren", model: "720S", price: 310000 },
  { id: 23, brand: "Rolls-Royce", model: "Phantom", price: 450000 },
  { id: 24, brand: "Bentley", model: "Continental GT", price: 240000 },
  { id: 25, brand: "Jaguar", model: "XF", price: 58000 },
  { id: 26, brand: "Land Rover", model: "Defender", price: 70000 },
  { id: 27, brand: "Suzuki", model: "Swift", price: 18000 },
  { id: 28, brand: "Mitsubishi", model: "Outlander", price: 29000 },
  { id: 29, brand: "Peugeot", model: "3008", price: 31000 },
  { id: 30, brand: "Renault", model: "Megane", price: 25000 }
];




app.get('/', (req, res) => {
    res.send('<h1>Hello, User</h1><p>welcome to our website.</p>');
});
app.get("/toys", (req , res) => {
  res.send(toys)
});
app.get("/cars", (req , res) => {
  res.send(cars)
});

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});


