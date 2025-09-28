const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];

console.log(combined);

const person = { name: "Max", age: 30 };
const clonedPerson = { ...person };

console.log(clonedPerson);
