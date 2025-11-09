$(document).ready(function() {
  const data = JSON.parse(localStorage.getItem("userData"));

  if (!data) {
    $("main").html("<p style='text-align:center;color:red;'>No data found. Please go back to the <a href='index.html'>form page</a> and fill your details.</p>");
    return;
  }

  // For resume.html
  if ($("#resumeContent").length) {
    const resumeHTML = `
      <h2>${data.name}</h2>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Address:</strong> ${data.address}</p>
      <h3>Education</h3><p>${data.education}</p>
      <h3>Skills</h3><p>${data.skills}</p>
      <h3>Projects</h3><p>${data.projects}</p>
    `;
    $("#resumeContent").html(resumeHTML);
  }

  // For biodata.html
  if ($("#biodataContent").length) {
    const biodataHTML = `
      <table>
        <tr><th>Name:</th><td>${data.name}</td></tr>
        <tr><th>Date of Birth:</th><td>${data.dob}</td></tr>
        <tr><th>Gender:</th><td>${data.gender}</td></tr>
        <tr><th>Email:</th><td>${data.email}</td></tr>
        <tr><th>Phone:</th><td>${data.phone}</td></tr>
        <tr><th>Address:</th><td>${data.address}</td></tr>
        <tr><th>Education:</th><td>${data.education}</td></tr>
        <tr><th>Skills:</th><td>${data.skills}</td></tr>
        <tr><th>Projects:</th><td>${data.projects}</td></tr>
        <tr><th>Hobbies:</th><td>${data.hobbies}</td></tr>
      </table>
    `;
    $("#biodataContent").html(biodataHTML);
  }
});
