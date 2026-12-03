// Cookie functions (adapted from the tutorial). Used by index.html and Page2.html

// Read the value of a cookie by its name (returns null if it does not exist)
function GetCookie(nom) {
  nom = nom + "=";
  let liste = document.cookie.split(";");
  for (let i = 0; i < liste.length; i++) {
    let c = liste[i].trim();
    if (c.indexOf(nom) == 0) {
      return c.substring(nom.length, c.length);
    }
  }
  return null;
}

// Page 1: save the answer in a cookie (kept for one year, for the whole site)
function SaveFruit(fruit) {
  document.cookie = "fruit=" + fruit + "; max-age=31536000; path=/";
  let message = document.getElementById("fruit-message");
  message.textContent = "Saved! You chose " + fruit + ". Now go to Page 2.";
  message.className = "message ok";
}

// Page 2: read the cookie and show the matching image
function ShowFruit() {
  let fruit = GetCookie("fruit");
  let box = document.getElementById("fruit-box");
  let img = document.getElementById("fruit-img");
  let text = document.getElementById("fruit-text");

  if (fruit == "apples") {
    img.src = "apple.jpg";
    img.alt = "Red and green apples";
    text.textContent = "You prefer apples!";
    box.style.display = "block";
  } else if (fruit == "kiwis") {
    img.src = "kiwi.jpg";
    img.alt = "Kiwis, whole and cut in half";
    text.textContent = "You prefer kiwis!";
    box.style.display = "block";
  } else {
    // no cookie yet
    box.style.display = "none";
    document.getElementById("fruit-empty").textContent =
      "I don't know your favourite fruit yet. Answer the question on Page 1 first.";
  }
}
