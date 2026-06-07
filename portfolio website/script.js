document.addEventListener("DOMContentLoaded", () => {
    
    const timelineContainer = document.getElementById("timeline-section");
    const trackAxis = document.getElementById("trackAxis");
    const trainModule = document.getElementById("trainModule");
    const nodeIndicators = document.querySelectorAll(".node-indicator");

    // Interactive Scroll Matrix Engine
    const processTransitMatrix = () => {
        if (!timelineContainer || !trackAxis || window.innerWidth <= 968) {
            if (trackAxis) trackAxis.style.transform = "none";
            return;
        }

        const boundingBox = timelineContainer.getBoundingClientRect();
        const totalHeight = timelineContainer.offsetHeight;
        const viewportHeight = window.innerHeight;

        // Trace internal scroll parameters across bounded scroll zones
        const scrolledDistance = -boundingBox.top;
        const maxScrollReach = totalHeight - viewportHeight;
        
        // Clamp scale outputs safely between bounds
        let travelFactor = scrolledDistance / maxScrollReach;
        travelFactor = Math.max(0, Math.min(travelFactor, 1));

        // Evaluate the maximum transform range limit
        const trackOverflowWidth = trackAxis.scrollWidth - window.innerWidth;
        const matrixXTranslation = travelFactor * trackOverflowWidth;

        // Output matrix transformation strings
        trackAxis.style.transform = `translateX(-${matrixXTranslation}px)`;

        // Advance Train element smoothly along tracking line vectors
        const absoluteLineRange = trackAxis.scrollWidth - 120;
        const activeTrainPosition = travelFactor * absoluteLineRange;
        trainModule.style.transform = `translateX(${activeTrainPosition}px)`;

        // Evaluate station metrics matching passing coordinates
        nodeIndicators.forEach((node) => {
            const stationOffset = node.parentElement.offsetLeft;
            if (activeTrainPosition >= (stationOffset - 40)) {
                node.classList.add("path-active");
            } else {
                node.classList.remove("path-active");
            }
        });
    };

    // Fastened Event Pipeline Watchers
    window.addEventListener("scroll", processTransitMatrix);
    window.addEventListener("resize", processTransitMatrix);
    
    // Fire structural loop once on startup sequence entry point
    processTransitMatrix();
});