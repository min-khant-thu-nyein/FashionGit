 var man = document.getElementById("menCategory")
 var woman = document.getElementById("womenCategory")
 var kid = document.getElementById("kidCategory")

 var imageCate1 = document.getElementById("imageCate1")
 var imageCate2 = document.getElementById("imageCate2")
 var imageCate3 = document.getElementById("imageCate3")

 function hideShop() {
     document.getElementById("menCategory").style.display = "none";
     document.getElementById("womenCategory").style.display = "none";
     document.getElementById("kidCategory").style.display = "none";
 }

 hideShop()
 document.getElementById("imageCate1").addEventListener("mouseover", function() {

     document.getElementById("menCategory").style.display = "block";

 });
 imageCate1.addEventListener("mouseout", function() {

     man.style.display = "none";

 });



 imageCate2.addEventListener("mouseover", function() {

     woman.style.display = "block";

 });
 imageCate2.addEventListener("mouseout", function() {

     woman.style.display = "none";

 });
 imageCate3.addEventListener("mouseover", function() {

     kid.style.display = "block";

 });
 imageCate3.addEventListener("mouseout", function() {

     kid.style.display = "none";

 });

 // Imgae Group For Items