var motto = document.getElementById("motto");
motto.innerHTML = "Learning <strong>Javascript</strong> is <h3>fun!</h3>";


//motto.onclick = function () {
//    console.warn("Motto clicked");
//    motto.style.color = "blue";
//}

//motto.onclick = function () {
//    var h2 = document.getElementsByTagName("h2");
//    h2[0].style.color = "green";
//}

motto.addEventListener("click", function () {
    console.warn("Motto clicked");
    h2[0].style.color = "blue";
})

motto.addEventListener("click", function () {
var h2 = document.getElementsByTagName("h2");
   h2[0].style.color = "green";
})