let marks = [70, 20, 30, 90, 50, 80, 60];

function calculateMarks(){
    let totalMarks = 0;
    for (let i = 0; i < marks.length; i++) {
        totalMarks += marks[i];
    }
    return totalMarks;

}

calculateMarks();

console.log(calculateMarks());