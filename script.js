$(document).ready(function() {
  $("#infoForm").submit(function(e) {
    e.preventDefault();

    const userData = {
      name: $("#name").val(),
      dob: $("#dob").val(),
      gender: $("#gender").val(),
      email: $("#email").val(),
      phone: $("#phone").val(),
      address: $("#address").val(),
      education: $("#education").val(),
      skills: $("#skills").val(),
      projects: $("#projects").val(),
      hobbies: $("#hobbies").val(),
    };

    // Save to localStorage
    localStorage.setItem("userData", JSON.stringify(userData));

    alert("Details saved successfully! Now choose a page to view your Resume or Bio-data.");
  });
});
