const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Navigation Toggle
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

const smoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

const scrollReveal = () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
}

const typewriterEffect = () => {
    const textElement = document.getElementById("typewriter");
    const words = ["Traveller", "Vlogger", "Teacher"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 150;

    const type = () => {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            charIndex--;
            typeSpeed = 100;
        } else {
            charIndex++;
            typeSpeed = 200;
        }

        textElement.textContent = currentWord.substring(0, charIndex);

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before next word
        }

        setTimeout(type, typeSpeed);
    };

    if (textElement) {
        type();
    }
}

const instagramScroll = () => {
    const track = document.querySelector(".instagram-track");
    const cards = document.querySelectorAll(".instagram-card");

    if (!track || cards.length === 0) return;

    // Duplicate cards for seamless infinite loop
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });
}

const initPreloader = () => {
    const preloader = document.querySelector('#preloader');
    const signature = document.querySelector('.preloader-signature');
    const line = document.querySelector('.loader-line');

    if (!preloader) return;

    const tl = gsap.timeline({
        onComplete: () => {
            preloader.style.display = 'none';
        }
    });

    tl.to(signature, {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out"
    })
        .to(line, {
            width: '200px',
            duration: 1.2,
            ease: "power2.inOut"
        }, "-=0.8")
        .to(preloader, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
            delay: 0.2
        })
        .from(".hero-text > *", {
            y: 50,
            opacity: 0,
            stagger: 0.2,
            duration: 1,
            ease: "power3.out"
        }, "-=0.3");
}

const initParallax = () => {
    // Hero Blobs Parallax
    gsap.to(".blob-1", {
        y: 100,
        x: -50,
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });

    gsap.to(".blob-2", {
        y: -150,
        x: 50,
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });

    // About Section Shape Parallax
    gsap.to(".shape-tri", {
        y: -100,
        rotation: 45,
        scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5
        }
    });

    // Contact Pattern Parallax
    gsap.to(".contact-bg-pattern", {
        y: -50,
        scrollTrigger: {
            trigger: "#contact",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
    });
}

const initSmoothScroll = () => {
    // Initialize Lenis
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
}


const app = () => {
    initPreloader();
    initSmoothScroll();
    initParallax();
    navSlide();
    typewriterEffect();
    instagramScroll();
    smoothScroll();
    scrollReveal();
}

app();
