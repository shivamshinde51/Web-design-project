    document.getElementById("contactForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("name").value;
      var email = document.getElementById("email").value;
      var msg = document.getElementById("msg").value;
      var result = document.getElementById("result");

      if (name == "" || email == "" || msg == "") {
        result.style.color = "red";
        result.textContent = "Please fill in all fields.";
      } else if (email.indexOf("@") == -1) {
        result.style.color = "red";
        result.textContent = "Please enter a valid email.";
      } else {
        result.style.color = "green";
        result.textContent = "Thanks " + name + "! We will reply soon.";
        document.getElementById("contactForm").reset();
      }
    });
  
