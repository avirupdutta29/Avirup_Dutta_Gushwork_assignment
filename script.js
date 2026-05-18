    const processTabs = document.querySelectorAll(".process-tab");

    processTabs.forEach((tab) => {

        tab.addEventListener("click", () => {

            processTabs.forEach((item) => {
                item.classList.remove("active");
            });

            tab.classList.add("active");

        });

    });

    const featuredImage = document.getElementById("featured-image");
    const zoomArea = document.getElementById("zoom-area");

    const thumbnails = document.querySelectorAll(".thumb-box img");


    thumbnails.forEach((thumb) => {

        thumb.addEventListener("click", () => {

        
            featuredImage.src = thumb.dataset.full;

       
            document.querySelectorAll(".thumb-box")
            .forEach(box => box.classList.remove("active"));

      s
        thumb.parentElement.classList.add("active");
    });

});



    zoomArea.addEventListener("mousemove", function(e){

        const rect = zoomArea.getBoundingClientRect();

    
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

    
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;

    
        featuredImage.style.transformOrigin =
            `${xPercent}% ${yPercent}%`;

    
        featuredImage.style.transform = "scale(2)";
    });



    zoomArea.addEventListener("mouseleave", () => {

        featuredImage.style.transformOrigin = "center center";

        featuredImage.style.transform = "scale(1)";
    });



    const thumbBoxes = document.querySelectorAll(".thumb-box");

    thumbBoxes.forEach((thumb) => {

        thumb.addEventListener("click", () => {

                thumbBoxes.forEach((item) => {
                item.classList.remove("active");
            });

            thumb.classList.add("active");

        });

    });

