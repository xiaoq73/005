const timelineData = [
    {
        time: "1:00 PM",
        title: "The Adventure Begins",
        location: "Finch Station",
        description: "Meeting up to start our special day together.",
        icon: "fa-train"
    },
    {
        time: "1:40 PM",
        title: "Lunch Date",
        location: "147 Harbord St",
        description: "Enjoying some delicious Fish & Chips.",
        icon: "fa-utensils"
    },
    {
        time: "2:20 PM",
        title: "Culture & History",
        location: "Royal Ontario Museum",
        description: "Exploring the wonders of the world at the ROM.",
        icon: "fa-landmark"
    },
    {
        time: "4:30 PM",
        title: "Wrapping Up Museum",
        location: "Royal Ontario Museum",
        description: "Heading out after soaking in all the history.",
        icon: "fa-person-walking"
    },
    {
        time: "4:50 PM",
        title: "Waterfront Views",
        location: "CN Tower Area",
        description: "A romantic walk along the Harbourfront.",
        icon: "fa-water"
    },
    {
        time: "5:20 PM",
        title: "Moving On",
        location: "CN Tower Area",
        description: "Leaving the tower views behind for our next stop.",
        icon: "fa-taxi"
    },
    {
        time: "5:30 PM",
        title: "Shopping Stroll",
        location: "Eaton Centre",
        description: "Walking through the heart of the city.",
        icon: "fa-bag-shopping"
    },
    {
        time: "5:50 PM",
        title: "Heading Home",
        location: "Eaton Centre",
        description: "Wrapping up our downtown adventure.",
        icon: "fa-train-subway"
    },
    {
        time: "6:30 PM",
        title: "Journey's End",
        location: "Finch Station",
        description: "Arriving back where we started, with new memories made.",
        icon: "fa-house"
    }
];

let currentStep = -1; // -1 means header is showing
const slideshowContainer = document.getElementById('slideshow-container');
const startBtn = document.getElementById('start-btn');
const mainHeader = document.getElementById('main-header');
const mainFooter = document.getElementById('main-footer');
const replayBtn = document.getElementById('replay-btn');
const navControls = document.getElementById('navigation-controls');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressIndicator = document.getElementById('progress-indicator');

// Initialize
startBtn.addEventListener('click', startJourney);
replayBtn.addEventListener('click', resetJourney);
prevBtn.addEventListener('click', goBack);
nextBtn.addEventListener('click', goNext);

// Pre-render all slides
timelineData.forEach((item, index) => {
    const slide = createSlide(item, index);
    slideshowContainer.appendChild(slide);
});

function createSlide(data, index) {
    const div = document.createElement('div');
    div.className = 'slide-item';
    div.id = `slide-${index}`;

    div.innerHTML = `
        <div class="timeline-icon"><i class="fa-solid ${data.icon}"></i></div>
        <span class="timeline-time">${data.time}</span>
        <h3 class="timeline-title">${data.title}</h3>
        <div class="timeline-location">
            <i class="fa-solid fa-location-dot"></i> ${data.location}
        </div>
        <p class="timeline-desc">${data.description}</p>
    `;
    return div;
}

function startJourney() {
    currentStep = 0;
    updateView();
}

function goNext() {
    if (currentStep < timelineData.length - 1) {
        currentStep++;
        updateView();
    } else {
        // Finish journey
        currentStep = timelineData.length; // Special index for footer
        updateView();
    }
}

function goBack() {
    if (currentStep > 0) {
        currentStep--;
        updateView();
    } else if (currentStep === 0) {
        currentStep = -1; // Back to header
        updateView();
    }
}

function updateView() {
    // Handle Header
    if (currentStep === -1) {
        mainHeader.classList.add('active-slide');
        navControls.classList.add('hidden');
        navControls.style.opacity = '0';
        navControls.style.pointerEvents = 'none';
    } else {
        mainHeader.classList.remove('active-slide');
    }

    // Handle Slides
    const slides = document.querySelectorAll('.slide-item');
    slides.forEach((slide, index) => {
        slide.classList.remove('active-slide', 'prev-slide', 'next-slide');

        if (index === currentStep) {
            slide.classList.add('active-slide');
        } else if (index < currentStep) {
            slide.classList.add('prev-slide');
        } else {
            slide.classList.add('next-slide');
        }
    });

    // Handle Footer
    if (currentStep === timelineData.length) {
        mainFooter.classList.add('active-slide');
        navControls.classList.add('hidden');
        navControls.style.opacity = '0';
        navControls.style.pointerEvents = 'none';
    } else {
        mainFooter.classList.remove('active-slide');
    }

    // Handle Controls
    if (currentStep >= 0 && currentStep < timelineData.length) {
        navControls.classList.remove('hidden');
        navControls.style.opacity = '1';
        navControls.style.pointerEvents = 'all';
        progressIndicator.textContent = `Stop ${currentStep + 1} of ${timelineData.length}`;
    }
}

function resetJourney() {
    currentStep = -1;
    updateView();
}
