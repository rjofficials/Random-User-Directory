let image = document.getElementById("img");
let info = document.getElementById("info");
let span = document.getElementById("span");
let name = document.getElementsByClassName("name");
let mail = document.getElementsByClassName("mail");
let address = document.getElementsByClassName("address");
let contact = document.getElementsByClassName("contact");
let pass = document.getElementsByClassName("pass");

async function userData() {
  let url = "https://randomuser.me/api/?results=10";

  try {
    console.log("Loading...");
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
  } catch (err) {
    console.log(err);
  }
}

userData();
