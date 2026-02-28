// Initialize AOS Animations
AOS.init({
    once: true,
    offset: 100,
    duration: 800,
    easing: 'ease-out-cubic',
});

// Typing Animation
const typingText = document.getElementById("typing-text");
const phrases = [
    "Aspiring IT Professional",
    "Strategic Thinker",
    "Lifelong Learner"
];
let phraseIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeIndicator() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, letterIndex - 1);
        letterIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, letterIndex + 1);
        letterIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && letterIndex === currentPhrase.length) {
        typeSpeed = 2000; // Pause at end of phrase
        isDeleting = true;
    } else if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pause before new phrase
    }

    setTimeout(typeIndicator, typeSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    // Start typing
    setTimeout(typeIndicator, 1000);

    // Navbar Scroll Effect
    const navbar = document.querySelector(".custom-nav");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(17, 17, 17, 0.98)";
            navbar.style.padding = "10px 0";
        } else {
            navbar.style.background = "rgba(17, 17, 17, 0.85)";
            navbar.style.padding = "15px 0";
        }
    });

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById("scrollTop");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("visible");
        } else {
            scrollTopBtn.classList.remove("visible");
        }
    });

    scrollTopBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Ripple Effect
    const buttons = document.querySelectorAll('.ripple-effect');
    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            let x = e.clientX - e.target.offsetLeft;
            let y = e.clientY - e.target.offsetTop;

            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.classList.add('ripple');
            this.appendChild(ripples);

            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });

    // Counter Animation
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    }

    // Intersection Observer for Counters
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasCounted) {
            animateCounters();
            hasCounted = true;
            // Also trigger progress lines
            document.querySelectorAll('.progress-line').forEach(line => {
                line.style.width = line.style.getPropertyValue('--w');
            });
        }
    }, { threshold: 0.5 });

    const dnaSection = document.getElementById('dna');
    if (dnaSection) observer.observe(dnaSection);

    // Progress bar animations for Growth Section
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.getAttribute('aria-valuenow') + '%';
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.custom-progress-bar').forEach(bar => {
        progressObserver.observe(bar);
    });

    // Interactive Quote Generator
    const quotes = [
        "Growth begins where comfort ends.",
        "Consistency builds confidence.",
        "Ethics define long-term success.",
        "Learning is my competitive advantage.",
        "Discipline today creates leadership tomorrow."
    ];

    const quoteText = document.getElementById("dynamic-quote");
    const quoteBtn = document.getElementById("generate-quote-btn");

    if (quoteBtn && quoteText) {
        quoteBtn.addEventListener("click", () => {
            // Fade out
            quoteText.style.opacity = 0;
            quoteText.style.transition = "opacity 0.3s ease";

            setTimeout(() => {
                const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
                quoteText.innerText = `"${randomQuote}"`;
                // Fade in
                quoteText.style.opacity = 1;
            }, 300);
        });
    }


    // Radar Chart.js
    const ctx = document.getElementById('dnaChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Analytical', 'Adaptability', 'Leadership', 'Communication', 'Emotional IQ', 'Technical'],
                datasets: [{
                    label: 'Skill Proficiency',
                    data: [96, 96, 90, 98, 95, 96],
                    backgroundColor: 'rgba(176, 141, 87, 0.2)', // Antique Gold transparent
                    borderColor: 'rgba(176, 141, 87, 1)',
                    pointBackgroundColor: '#4B1D3F', // Deep Mulberry points
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#5E2750', // Wine Plum border hover
                    borderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        pointLabels: {
                            color: 'rgba(255, 255, 255, 0.7)',
                            font: { family: 'Poppins', size: 11 }
                        },
                        ticks: {
                            display: false,
                            min: 0, max: 100
                        }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(42, 27, 29, 0.9)', // Dark Espresso
                        titleFont: { family: 'Playfair Display', size: 14 },
                        bodyFont: { family: 'Poppins', size: 13 },
                        padding: 10,
                        borderColor: 'rgba(176, 141, 87, 0.5)', // Antique Gold
                        borderWidth: 1
                    }
                }
            }
        });
    }

    // Contact Form Submission
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('form-success');

    if (form) {
        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
            btn.disabled = true;

            const formData = new FormData(form);

            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    form.classList.add('d-none');
                    successMsg.classList.remove('d-none');
                    successMsg.classList.add('animate__animated', 'animate__fadeInUp');
                } else {
                    alert('There was a problem submitting your form. Please ensure you have activated your email with FormSubmit first (try a regular submission without changing the code if this is your first time).');
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }
            } catch (error) {
                alert('An error occurred. Please try again later.');
                btn.innerHTML = originalText;
                btn.disabled = false;
            }
        });
    }

    // Auto-play Bootstrap Carousel manually initialization
    const valuesCarousel = document.getElementById('valuesCarousel');
    if (valuesCarousel) {
        new bootstrap.Carousel(valuesCarousel, {
            interval: 2000,
            ride: 'carousel',
            pause: 'hover'
        });
    }
});
