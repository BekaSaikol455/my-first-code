var marks = prompt("Put a number");

marks = Number(marks);

switch (true) {
    case (marks >= 90 && marks <= 100):
        document.write("A+")
        break

    case (marks >= 80 && marks <= 89):
        document.write("A")
        break

    case (marks >= 70 && marks <= 79):
        document.write("B")
        break

    case (marks >= 60 && marks <= 69):
        document.write("C")
        break

    case (marks >= 50 && marks <= 59):
        document.write("D")
        break

    case (marks >= 40 && marks <= 49):
        document.write("E")
        break

    default:
        document.write("F")
}



 