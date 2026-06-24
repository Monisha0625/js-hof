let criminals = [3, 8, 6, 7, 2, 9];
let highProfile = criminals.filter(level => level >= 7);
console.log("Problem 1 Output:", highProfile);


let powers = [10, 20, 30, 40];
let totalPower = powers.reduce((sum, power) => sum + power, 0);
console.log("Problem 2 Output:", totalPower);


let bracelets = [5, 10, 15];
let doubledPower = bracelets.map(power => power * 2);
console.log("Problem 3 Output:", doubledPower);


let threatLevels = [3, 5, 5, 7, 5];
let count = 0;
threatLevels.forEach(level => {
    if (level === 5) {
        count++;
    }
});
console.log("Problem 4 Output:", count);