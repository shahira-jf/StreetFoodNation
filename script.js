const d = new Date();
document.getElementById("dateTime").innerHTML = d;

function validateForm() {
  let x = document.forms["myForm"]["name"].value;
  if (x == "") {
    alert("Name must be filled out");
    return false;
  }
}