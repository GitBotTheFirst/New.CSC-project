//User management section
var UserID = "guest";



function openForm() {
  document.getElementById("form_blur_background").style.display = "block";
  document.getElementById("registration_form_launch_wraper").style.display = "none";
}

function closeForm() {
  document.getElementById("form_blur_background").style.display = "none";
  document.getElementById("registration_form_launch_wraper").style.display = "block";
}


//Sing in form
function openForm_sing_in() {
  document.getElementById("sign_in_form_blur_background").style.display = "block";
}

function closeForm_sing_in() {
  document.getElementById("sign_in_form_blur_background").style.display = "none";
}

function validate_signin() {
  let SCnum = document.getElementById("SCnum").value;
  let SCpwd = document.getElementById("SCpwd").value;
  if(SCnum != "SC202414230"){
    window.alert("User not found");
  }else{
    if(SCpwd != "bcspwd"){
      window.alert("Password invalid");
    }else{
      closeForm_sing_in()
      alert("Wellcome "+ SCnum);
    }
  }
}




//change background
document.addEventListener('DOMContentLoaded', (event) => {
  const backgroundClasses = ['bg-1', 'bg-2', 'bg-3'];
  let currentIndex = 0;
  const container = document.querySelector('.notices-section');

  // Set the initial background image
  container.classList.add(backgroundClasses[currentIndex]);

  // Function to change the background image
  function changeBackground(direction) {
    // Remove the current class
    //container[currentIndex].classList.remove(backgroundClasses[currentIndex]);
    container.classList.remove(backgroundClasses[currentIndex]);

    // Move to the next index, or loop back to 0 if at the end
    currentIndex = (currentIndex + 1) % backgroundClasses.length;

    // Add the new class
    //container[currentIndex].classList.add(backgroundClasses[currentIndex]);
    container.classList.add(backgroundClasses[currentIndex]);
  }
  setInterval(() => {
    changeBackground()
  }, 9000);
});