function calculateResult() {

  let name = document.getElementById("name").value;

  let sub1 = parseFloat(document.getElementById("sub1").value) || 0;

  let sub2 = parseFloat(document.getElementById("sub2").value) || 0;

  let sub3 = parseFloat(document.getElementById("sub3").value) || 0;

  let total = sub1 + sub2 + sub3;

  let average = total / 3;

  let grade = "";

  if (average >= 90) grade = "A+";

  else if (average >= 80) grade = "A";

  else if (average >= 70) grade = "B";

  else if (average >= 60) grade = "C";

  else if (average >= 50) grade = "D";

  else grade = "F (Fail)";

  document.getElementById("studentName").innerText = "Student: " + name;

  document.getElementById("totalMarks").innerText = "Total Marks: " + total;

  document.getElementById("averageMarks").innerText = "Average: " + average.toFixed(2);

  document.getElementById("grade").innerText = "Grade: " + grade;

  document.getElementById("resultBox").style.display = "block";

}