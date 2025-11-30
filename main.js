// 1) Count how many even numbers are in an array
// Assignment 1

const evenNumber = [1, 2, 6, 8, 10, 11, 20, 21];

let evenCount = 0;

// loop through array and count only even numbers
for (let i = 0; i < evenNumber.length; i++) {

    if (evenNumber[i] % 2 === 0) {
        evenCount++;
    }

}

document.writeln("Total Even Numbers: " + evenCount);
document.writeln("<br>");


// ----------------------------------------------------------------------
// 2) Count how many ratings are equal to 5
// Assignment 2

const ratings = [5, 2, 3, 5, 6, 2];

let ratingCount = 0;

// loop to find 5-star ratings
for (let i = 0; i < ratings.length; i++) {
    if (ratings[i] === 5) {
        ratingCount++;
    }
}

document.writeln(`There are ${ratingCount} ratings that are equal to 5.`);
document.writeln("<br>");


// ----------------------------------------------------------------------
// 3) Check temperature and display Normal / Fever
// Assignment 3

const temperature = [98.4, 101.1, 99.0, 102.5, 100.1];

// loop through temperatures
for (let i = 0; i < temperature.length; i++) {

    if (temperature[i] <= 100) {
        document.writeln("Normal");
    } else {
        document.writeln("Fever");
    }

    document.writeln("<br>");
}
