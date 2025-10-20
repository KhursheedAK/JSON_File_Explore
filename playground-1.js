import { readFileSync, write, writeFileSync } from 'fs';

// reading a file --stored as bits & bytes
const dataBuffer = readFileSync('./file.json');
console.log(dataBuffer);
// convert bits & bytes to String
const dataBody = dataBuffer.toString();
console.log(dataBody);
// convert the JSON string to javascript object
const data = JSON.parse(dataBody);
console.log(data);

const newName = 'WhiteCloud';
const newAge = '84';

data.name = newName;
data.age = newAge;

const editedData = JSON.stringify(data);

writeFileSync('./file.json', editedData);
