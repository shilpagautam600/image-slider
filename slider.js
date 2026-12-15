
class ImageSlider {
    constructor(selector) {
        this.slider = document.querySelector(selector);

        this.track = this.slider.querySelector(".slider-track");
        this.prevBtn = this.slider.querySelector(".prev");
        this.nextBtn = this.slider.querySelector(".next");

        this.dotsContainer =
            document.querySelector(".slider-dots");

        this.originalSlides =
            Array.from(this.track.children);

        this.totalSlides = this.originalSlides.length;

        this.currentIndex = 1;
        this.isAnimating = false;

        this.init();
    }
    init() {
        if (this.totalSlides === 0) return;

        // Clone first and last slides
        const firstClone =
            this.originalSlides[0].cloneNode(true);

        const lastClone =
            this.originalSlides[this.totalSlides - 1].cloneNode(true);

        firstClone.setAttribute("aria-hidden", "true");
        lastClone.setAttribute("aria-hidden", "true");

        this.track.appendChild(firstClone);
        this.track.insertBefore(lastClone, this.track.firstChild);

        this.createDots();
        this.updatePosition(false);
        this.updateDots();
        this.nextBtn.addEventListener("click", () => {
            this.next();
        });

        this.prevBtn.addEventListener("click", () => {
            this.previous();
        });
        this.track.addEventListener(
            "transitionend",
            () => this.handleTransitionEnd()
        );
    }
    createDots() {
        this.dotsContainer.innerHTML = "";

        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement("button");

            dot.classList.add("dot");
            dot.setAttribute("aria-label", `Go to slide ${i + 1}`);

            dot.addEventListener("click", () => {
                this.goToSlide(i);
            });

            this.dotsContainer.appendChild(dot);
        }
        this.dots = Array.from(
            this.dotsContainer.children
        );
    }
    next() {
        if (this.isAnimating) return;

        this.currentIndex++;
        this.updatePosition(true);
        this.isAnimating = true;
        this.updateDots();
    }
    previous() {
        if (this.isAnimating) return;

        this.currentIndex--;
        this.updatePosition(true);
        this.isAnimating = true;
        this.updateDots();
    }
    goToSlide(index) {
        if (this.isAnimating) return;

        this.currentIndex = index + 1;

        this.updatePosition(true);
        this.isAnimating = true;
        this.updateDots();
    }
    updatePosition(animate) {
        this.track.style.transition = animate
            ? "transform 0.5s ease-in-out"
            : "none";

        const slideWidth = this.slider.clientWidth;

        this.track.style.transform =
            `translateX(-${this.currentIndex * slideWidth}px)`;
    }
    updateDots() {
        let activeIndex =
            (this.currentIndex - 1 + this.totalSlides)
            % this.totalSlides;

        this.dots.forEach((dot, index) => {
            dot.classList.toggle(
                "active",
                index === activeIndex
            );
        });
    }
    handleTransitionEnd() {
        if (this.currentIndex === this.totalSlides + 1) {
            this.currentIndex = 1;
            this.updatePosition(false);
        }

        if (this.currentIndex === 0) {
            this.currentIndex = this.totalSlides;
            this.updatePosition(false);
        }

        this.isAnimating = false;
        this.updateDots();
    }
    handleResize() {
        this.updatePosition(false);
    }
}

// Create slider instance
const slider = new ImageSlider("#imageSlider");

// Responsive resizing
window.addEventListener("resize", () => {
    slider.handleResize();
});
