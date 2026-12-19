let buttons = document.querySelectorAll(".button");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        let color = button.id;

        document.body.style.backgroundColor = color;

        document.body.style.color = "white";

    });

    /* 1. querySelectorAll() selects all color boxes.
       2. forEach() visits each box.
       3. button represents the current box.
       4. addEventListener() waits for a click on that box.
       5. button.id gets its color name.
       6. backgroundColor changes the page background. */  

    });