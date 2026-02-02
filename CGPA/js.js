let marks = 54;
let grade;
let cgpa;

switch (true) {
    case (marks >= 80 && marks <= 100):
        grade = "A+";
        cgpa = 4.00;
        break;

    case (marks >= 75):
        grade = "A";
        cgpa = 3.75;
        break;

    case (marks >= 70):
        grade = "A-";
        cgpa = 3.50;
        break;

    case (marks >= 65):
        grade = "B+";
        cgpa = 3.25;
        break;

    case (marks >= 60):
        grade = "B";
        cgpa = 3.00;
        break;    

    case (marks >= 55):
        grade = "B-";
        cgpa = 2.75;
        break;

    case (marks >= 50):
        grade = "C+";
        cgpa = 2.50;
        break;    

    case (marks >= 45):
        grade = "C-";
        cgpa = 2.25;
        break;

    case (marks >= 40):
        grade = "D";
        cgpa = 2.00;
        break;    

    default:
        grade = "F";
        cgpa = 0.00;
}

console.log("Marks:", marks);
console.log("Grade:", grade);
console.log("CGPA:", cgpa);
