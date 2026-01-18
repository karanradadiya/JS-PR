alert("JS is connected!");

let choice = parseInt(prompt(`
MENU
1. Area of Triangle
2. Temperature Conversion (C to F)
3. Area of Rectangle
4. Area of Circle
5. Feet to Inches
6. Algebraic Formulas

Enter your choice (1-6):
`));

if (isNaN(choice)) {
    console.log("Invalid input");
}

else if (choice === 1) {
    let base = Number(prompt("Enter base"));
    let height = Number(prompt("Enter height"));
    console.log("Area of Triangle = " + (0.5 * base * height));
}

else if (choice === 2) {
    let c = Number(prompt("Enter Celsius"));
    console.log("Fahrenheit = " + ((c * 9/5) + 32));
}

else if (choice === 3) {
    let length = Number(prompt("Enter length"));
    let width = Number(prompt("Enter width"));
    console.log("Area of Rectangle = " + (length * width));
}

else if (choice === 4) {
    let r = Number(prompt("Enter radius"));
    console.log("Area of Circle = " + (Math.PI * r * r));
}

else if (choice === 5) {
    let feet = Number(prompt("Enter feet"));
    console.log("Feet into Inches = " + (feet * 12));
}

else if (choice === 6) {
    let a = Number(prompt("Enter a"));
    let b = Number(prompt("Enter b"));
    let c = Number(prompt("Enter c"));

    console.log("a² - b² = " + ((a - b) * (a + b)));
    console.log("(a - b)² = " + (a*a - 2*a*b + b*b));
    console.log("(a + b + c)² = " +
        (a*a + b*b + c*c + 2*a*b + 2*a*c + 2*b*c));
    console.log("(a - b - c)² = " +
        (a*a + b*b + c*c - 2*a*b - 2*a*c + 2*b*c));
    console.log("(a - b)³ = " +
        (a*a*a - 3*a*a*b + 3*a*b*b - b*b*b));
}

else {
    console.log("Invalid Choice");
}
