
const initalValue = process.argv.slice(2);
const secondValue = initalValue.reduce( (acc, current) => parseInt(acc) + parseInt(current), 0);
console.log(secondValue);