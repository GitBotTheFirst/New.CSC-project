//User management section
let UserID = "guest";
function check_user_status() {
  if (UserID == "client") {
    document.getElementById("singed_in").style.display = "block";
    document.getElementById("sing_in").style.display = "none";
  } else if (UserID == "guest") {
    document.getElementById("sing_in").style.display = "block";
    document.getElementById("singed_in").style.display = "none";
  }
}

function login_mouseover(element) {
  element.innerHTML = "Logout";
}

function login_mouseout(element) {
  element.innerHTML = "SC14230";
}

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
  if (SCnum != "SC14230") {
    window.alert("User not found");
  } else {
    if (SCpwd != "bcspwd") {
      window.alert("Password invalid");
    } else {
      UserID = "client"
      closeForm_sing_in();
      check_user_status();
      alert("Wellcome " + SCnum);
    }
  }
}

function logout_c(){
  UserID = "guest";
  check_user_status();
}
