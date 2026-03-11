const buttons = document.querySelectorAll(".view-product");
const carouselContent = document.getElementById("carouselContent");
const productModal = document.getElementById("productModal");

console.log("Found buttons:", buttons.length);
console.log("Carousel content element:", carouselContent);

buttons.forEach((button, i) => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        const imagesStr = button.dataset.images;
        console.log("Button clicked. Images string:", imagesStr);

        const images = imagesStr.split(",").map(s => s.trim());
        console.log("Parsed images array:", images);

        carouselContent.innerHTML = "";

        images.forEach((src, index) => {
            console.log(`Adding image ${index}: ${src}`);

            const isVideo = /\.(mp4|mov|webm)$/i.test(src);

            const item = document.createElement("div");
            item.className = "carousel-item";
            if (index === 0) item.classList.add("active");

            if (isVideo) {
                item.innerHTML = `<video width="100%" height="500" style="object-fit: contain;" controls>
          <source src="${src}">
          Your browser does not support the video tag.
        </video>`;
            } else {
                item.innerHTML = `<img src="${src}" class="d-block w-100" alt="Product image ${index + 1}">`;
            }

            carouselContent.appendChild(item);
        });

        console.log("Carousel items added:", carouselContent.children.length);

        // Инициализируем/переинициализируем Bootstrap карусель
        const carouselElement = document.getElementById("productCarousel");
        if (carouselElement) {

            const bsCarousel = bootstrap.Carousel.getInstance(carouselElement);
            if (bsCarousel) {
                bsCarousel.dispose();
            }
            // Create new instance
            const carousel = new bootstrap.Carousel(carouselElement, {
                interval: false
            });
            console.log("Carousel initialized");
        }
    });
});