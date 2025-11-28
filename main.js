// HERO ANIMATIONS
gsap.from(".hero h1", {opacity:0, y:60, duration:1.3, ease:"power3.out"});
gsap.to(".gold-line", {opacity:1, width:"140px", duration:1.2, delay:0.6});

// SUBTITLE + CTA
gsap.from(".subtitle", {opacity:0, y:40, duration:1.2, delay:0.7});
gsap.from(".cta", {opacity:0, y:30, duration:1.2, delay:0.9});

// PARALLAX SCROLL ON BACKGROUND
gsap.to("body::before", {
  scrollTrigger:{
    trigger:"body",
    start:"top top",
    end:"bottom bottom",
    scrub:2,
  },
  backgroundPosition:"50% 60%",
});
