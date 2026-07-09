// Category

function hideRegister() {

    document.getElementById("registerBox").style.display = "none";
};



function showRegister() {


    document.getElementById("registerBtn").addEventListener("click", function() {
        document.getElementById("registerBox").style.display = "block";


    })
}



function Hidebutton() {
    document.getElementById("closeRegister").addEventListener("click", function() {
        document.getElementById("registerBox").style.display = "none";


    });
};


//  Items 
function hideItmes() {
    document.getElementById("clothingSection").style.display = "block";
    document.getElementById("bagSection").style.display = "none";
    document.getElementById("shoeSection").style.display = "none";
    document.getElementById("accessorySection").style.display = "none";

}

function showItem() {
    document.getElementById("clothBtn").addEventListener("click", function() {
        document.getElementById("clothingSection").style.display = "block";

        document.getElementById("bagSection").style.display = "none";
        document.getElementById("shoeSection").style.display = "none";
        document.getElementById("accessorySection").style.display = "none";

    });


    document.getElementById("BagBtn").addEventListener("click", function() {


        document.getElementById("bagSection").style.display = "block";
        document.getElementById("clothingSection").style.display = "none";
        document.getElementById("shoeSection").style.display = "none";
        document.getElementById("accessorySection").style.display = "none";

    })

    document.getElementById("ShoeBtn").addEventListener("click", function() {

        document.getElementById("shoeSection").style.display = "block";
        document.getElementById("bagSection").style.display = "none";
        document.getElementById("clothingSection").style.display = "none";
        document.getElementById("accessorySection").style.display = "none";


    })

    document.getElementById("AccessoryBtn").addEventListener("click", function() {

        document.getElementById("accessorySection").style.display = "block";
        document.getElementById("shoeSection").style.display = "none";
        document.getElementById("bagSection").style.display = "none";
        document.getElementById("clothingSection").style.display = "none";



    })

}




//Alert Box
function addCartAlert() {
    document.getElementById("addCartBtn").addEventListener("click", function() {

        document.getElementById("alertAddCart").style.display = "block"

    });

};



function closeAlertBox() {
    document.getElementById("closeAlert").addEventListener("click", function() {

        document.getElementById("alertAddCart").style.display = "none"

    });

}

//Order Alert
// function OrderAlertBox() {
//     document.getElementById("orderAlert").addEventListener("click", function() {

//         document.getElementById("staticBackdrop").style.display = "block"

//     });

// }


//Product Detail

// Choosing Color

function hideSelectColor() {

    document.getElementById("Acolor").style.display = "block";
    document.getElementById("wcolor").style.display = "none";
    document.getElementById("bcolor").style.display = "none";
    document.getElementById("gcolor").style.display = "none";


};

function showSelectColor() {

    document.getElementById("whiteitem").addEventListener("click", function() {

        document.getElementById("wcolor").style.display = "block";
        document.getElementById("Acolor").style.display = "none";
        document.getElementById("bcolor").style.display = "none";
        document.getElementById("gcolor").style.display = "none";

    })

    document.getElementById("blackitem").addEventListener("click", function() {

        document.getElementById("bcolor").style.display = "block";
        document.getElementById("wcolor").style.display = "none";
        document.getElementById("Acolor").style.display = "none";
        document.getElementById("gcolor").style.display = "none";

    });

    document.getElementById("greyitem").addEventListener("click", function() {

        document.getElementById("gcolor").style.display = "block";
        document.getElementById("bcolor").style.display = "none";
        document.getElementById("wcolor").style.display = "none";
        document.getElementById("Acolor").style.display = "none";


    })
}


// Size
function hideSelectSize() {

    document.getElementById("Asize").style.display = "block";
    document.getElementById("xssize").style.display = "none";
    document.getElementById("smsize").style.display = "none";
    document.getElementById("msize").style.display = "none";
    document.getElementById("lsize").style.display = "none";
}

function showSelectsize() {

    document.getElementById("xsitem").addEventListener("click", function() {

        document.getElementById("Asize").style.display = "none";
        document.getElementById("xssize").style.display = "block";
        document.getElementById("smsize").style.display = "none";
        document.getElementById("msize").style.display = "none";
        document.getElementById("lsize").style.display = "none";
    });


    document.getElementById("smitem").addEventListener("click", function() {

        document.getElementById("Asize").style.display = "none";
        document.getElementById("xssize").style.display = "none";
        document.getElementById("smsize").style.display = "block";
        document.getElementById("msize").style.display = "none";
        document.getElementById("lsize").style.display = "none";
    });


    document.getElementById("mitem").addEventListener("click", function() {

        document.getElementById("Asize").style.display = "none";
        document.getElementById("xssize").style.display = "none";
        document.getElementById("smsize").style.display = "none";
        document.getElementById("msize").style.display = "block";
        document.getElementById("lsize").style.display = "none";
    });


    document.getElementById("litem").addEventListener("click", function() {

        document.getElementById("Asize").style.display = "none";
        document.getElementById("xssize").style.display = "none";
        document.getElementById("smsize").style.display = "none";
        document.getElementById("msize").style.display = "none";
        document.getElementById("lsize").style.display = "block";
    });

}

//Payment Method
function hideSelectMethod() {

    document.getElementById("Amethod").style.display = "block";
    document.getElementById("ppmethod").style.display = "none";
    document.getElementById("mmethod").style.display = "none";
    document.getElementById("vmethod").style.display = "none";

};

function showSelectMethod() {

    document.getElementById("method1").addEventListener("click", function() {

        document.getElementById("ppmethod").style.display = "block";
        document.getElementById("Amethod").style.display = "none";
        document.getElementById("mmethod").style.display = "none";
        document.getElementById("vmethod").style.display = "none";
    });


    document.getElementById("method2").addEventListener("click", function() {

        document.getElementById("Amethod").style.display = "none";
        document.getElementById("ppmethod").style.display = "none";
        document.getElementById("mmethod").style.display = "block";
        document.getElementById("vmethod").style.display = "none";
    });

    document.getElementById("method3").addEventListener("click", function() {

        document.getElementById("Amethod").style.display = "none";
        document.getElementById("ppmethod").style.display = "none";
        document.getElementById("mmethod").style.display = "none";
        document.getElementById("vmethod").style.display = "block";
    });
}

//Cart Delete Button





function hideCart() {
    document.getElementById("btn1").addEventListener("click", function() {

        document.getElementById("cart1").style.display = "none";
        document.getElementById("total1").style.display = "none";

    });

    document.getElementById("btn2").addEventListener("click", function() {

        document.getElementById("cart2").style.display = "none";
        document.getElementById("total1").style.display = "none";


    });

};



const decrementButton = document.querySelector(".decrement-button");
const incrementButton = document.querySelector(".increment-button");
const quantityField = document.querySelector(".quantity-field");


// Add event listeners
function increaseAndDecrease() {
    decrementButton.addEventListener("click", () => {
        if (quantityField.value > 1) {
            quantityField.value = parseInt(quantityField.value) - 1;
        }
    });

    incrementButton.addEventListener("click", () => {
        quantityField.value = parseInt(quantityField.value) + 1;
    });
}