// constant varibale for kelvin which is 293.
const kelvin = 0;
// celsius is the conversion from kelvin done by subtracting by 273.
let celsius = kelvin - 273;
// changeable variable fahrenheit.
let fahrenheit = celsius * (9/5) + 32;
//fahrenheit variable rounded.
fahrenheit = Math.floor(fahrenheit);

console.log(`The temperature is ${fahrenheit} degrees Fahrenheit.
`)
