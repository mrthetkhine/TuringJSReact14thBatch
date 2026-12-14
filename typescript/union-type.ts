type ID = string | number;
let userId: ID;
userId = 123; // valid
console.log('userId:', userId.toFixed(2)); // valid, because userId is a number

userId = "abc"; 
console.log('userId:', userId.toUpperCase()); // valid, because userId is a string