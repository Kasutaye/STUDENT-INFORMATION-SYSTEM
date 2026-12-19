function calculateCGPA() {
  let count = Number(prompt("How many subjects do you have?"));
  let totalPoints = 0;

  for (let i = 1; i <= count; i++) {
    let subject = prompt("Enter subject " + i + " name:");
    let score = Number(prompt("Enter score for " + subject + " (out of 100):"));

    let point = 0;

    // Convert score out of 100 to grade point out of 4
    if (score >= 85) {
      point = 4.0;
    } else if (score >= 70) {
      point = 3.0;
    } else if (score >= 50) {
      point = 2.0;
    } else if (score >= 40) {
      point = 1.0;
    } else {
      point = 0.0;
    }

    alert(subject + " Grade Point: " + point + " / 4.0");
    totalPoints = totalPoints + point;
  }

  // Calculate overall CGPA out of 4
  let cgpa = totalPoints / count;
  let comment = "";

  if (cgpa >= 3.5) {
    comment = "Excellent";
  } else if (cgpa >= 3.0) {
    comment = "Very Good";
  } else if (cgpa >= 2.0) {
    comment = "Good";
  } else {
    comment = "Needs Improvement";
  }

  alert("Final CGPA: " + cgpa.toFixed(2) + " / 4.00\nComment: " + comment);
}
