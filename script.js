function showData(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let address = document.getElementById("address").value;

document.getElementById("result").innerHTML =
"Name: " + name + "<br>" +
"Email: " + email + "<br>" +
"Phone: " + phone + "<br>" +
"Address: " + address;

}