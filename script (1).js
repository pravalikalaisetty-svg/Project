function saveData() {
    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

    let student = {
        name: name,
        marks: marks
    };

    localStorage.setItem("studentData", JSON.stringify(student));
    alert("Data Saved Successfully");
}

function showData() {
    let data = JSON.parse(localStorage.getItem("studentData"));

    if (!data) return;

    let result = "Name: " + data.name + "<br>";
    result += "Marks: " + data.marks + "<br>";

    if (data.marks >= 50) {
        result += "Status: Pass ✅";
    } else {
        result += "Status: Needs Improvement ❌";
    }

    document.getElementById("output").innerHTML = result;
}

showData();
function compareScores() {
    alert("This feature compares current marks with previous assessments.");
}

function talkTeacher() {
    alert("This feature allows students to communicate with teachers.");
}

function takeClass() {
    alert("This feature allows students to attend online classes.");
}
