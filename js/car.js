var marks = prompt("put a number");

marks = Number(marks);

switch(true){
    case(marks >=80 && marks<101):
    document.write("A+")
    break

    case (marks >=70 && marks <= 79):
        document.write("A")
        break

        default:
  document.write("f")
}


