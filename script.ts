let input: string = prompt(`
MENU
1. Area of Triangle
2. Temperature Conversion (C to F)
3. Area of Rectangle
4. Area of Circle
5. Feet to Inches
6. Algebraic Formulas

Enter your choice (1-6):
`) ?? "0";   // ensures it's always a string

let choice: number = parseInt(input);

if (isNaN(choice)) {
    console.log("Invalid input");
}

else if (choice === 1) {
    let base: number = Number(prompt("Enter base") ?? "0");
    let height: number = Number(prompt("Enter height") ?? "0");
    console.log("Area of Triangle = " + (0.5 * base * height));
}

else if (choice === 2) {
    let c: number = Number(prompt("Enter Celsius") ?? "0");
    console.log("Fahrenheit = " + ((c * 9/5) + 32));
}

else if (choice === 3) {
    let length: number = Number(prompt("Enter length") ?? "0");
    let width: number = Number(prompt("Enter width") ?? "0");
    console.log("Area of Rectangle = " + (length * width));
}

else if (choice === 4) {
    let r: number = Number(prompt("Enter radius") ?? "0");
    console.log("Area of Circle = " + (Math.PI * r * r));
}

else if (choice === 5) {
    let feet: number = Number(prompt("Enter feet") ?? "0");
    console.log("Feet into Inches = " + (feet * 12));
}

else if (choice === 6) {
    let a: number = Number(prompt("Enter a") ?? "0");
    let b: number = Number(prompt("Enter b") ?? "0");
    let c: number = Number(prompt("Enter c") ?? "0");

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
