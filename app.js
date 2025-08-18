// Add event listeners for the three buttons
 function follow(message) {
  alert(message);

}

document.addEventListener("DOMContentLoaded", function () {
  const signInBtn = document.getElementById("signInBtn");
  const signUpBtn = document.getElementById("signUpBtn");
  const freeBtn = document.getElementById("freeBtn");

  if (signInBtn) {
    signInBtn.addEventListener("click", function () {
      follow("We're signing you in");
    });

     if(signInBtn) signInBtn.style.backgroundColor = 'red'
  }
  if (signUpBtn) {
    signUpBtn.addEventListener("click", function () {
      follow("You're signing up");
    });

     if(signUpBtn) signUpBtn.style.backgroundColor = 'red';
  }
  if (freeBtn) {
    freeBtn.addEventListener("click", function () {
      follow("You're on free mode");
    });

     if(freeBtn) freeBtn.style.backgroundColor = 'red';
  }
})

  