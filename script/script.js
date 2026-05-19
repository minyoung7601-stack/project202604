$(document).ready(function () {
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // ========================================
  // Scroll Progress Indicator
  // ========================================
  const scrollIndicator = $('<div class="scroll-indicator"></div>');
  $("body").append(scrollIndicator);

  $(window).on("scroll", function () {
    const scrollTop = $(window).scrollTop();
    const docHeight = $(document).height() - $(window).height();
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollIndicator.css("width", scrollPercent + "%");
  });

  // ========================================
  // Header Scroll Effect
  // ========================================
  let lastScroll = 0;
  $(window).on("scroll", function () {
    const currentScroll = $(window).scrollTop();
    const header = $(".header");

    if (currentScroll > 100) {
      header.css({
        "box-shadow": "0 2px 20px rgba(0,0,0,0.1)",
        padding: "10px 0",
      });
    } else {
      header.css({
        "box-shadow": "none",
        padding: "15px 0",
      });
    }

    lastScroll = currentScroll;
  });

  // ========================================
  // Landing Section Animations
  // ========================================
  const landingTl = gsap.timeline({ delay: 0.3 });

  landingTl
    .from(".landing-badge", {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: "power3.out",
    })
    .from(
      ".landing-title",
      {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power3.out",
      },
      "-=0.5",
    )
    .from(
      ".landing-desc",
      {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power3.out",
      },
      "-=0.6",
    )
    .from(
      ".landing-icons .icon-item",
      {
        duration: 0.6,
        y: 20,
        opacity: 0,
        stagger: 0.1,
        ease: "back.out(1.7)",
      },
      "-=0.4",
    )
    .from(
      ".landing-cta",
      {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power3.out",
      },
      "-=0.3",
    )
    .from(
      ".bg-shape",
      {
        duration: 1.5,
        scale: 0,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out",
      },
      "-=1",
    );

  // Background shapes floating animation
  gsap.to(".pink-circle", {
    y: -30,
    x: 20,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
  });

  gsap.to(".yellow-circle", {
    y: 20,
    x: -15,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
  });

  gsap.to(".blue-circle", {
    y: -20,
    x: 25,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
  });

  gsap.to(".pink-square", {
    rotation: 25,
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
  });

  gsap.to(".pink-diamond", {
    rotation: 60,
    scale: 1.1,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
  });

  // Landing CTA hover effect
  $(".landing-cta")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1.05,
        boxShadow: "0 15px 40px rgba(66, 103, 178, 0.4)",
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1,
        boxShadow: "0 8px 25px rgba(66, 103, 178, 0.3)",
        ease: "power2.out",
      });
    });

  // Icon items hover animation
  $(".icon-item")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1.15,
        y: -8,
        ease: "back.out(1.7)",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1,
        y: 0,
        ease: "power2.out",
      });
    });

  // ========================================
  // Smooth Scroll Navigation
  // ========================================
  $(".logo, .nav-list a, .resume-btn").on("click", function (e) {
    e.preventDefault();
    if ($(this).is(".nav-list a")) {
      $(".nav-list a").removeClass("active");
      $(this).addClass("active");
    }

    const target = $(this).attr("href");
    if (target && target.startsWith("#")) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: target, offsetY: 80 },
        ease: "power3.inOut",
      });
    }
  });

  // ========================================
  // Active Navigation Link
  // ========================================
  const sections = $(".section, .footer");
  $(window).on("scroll", function () {
    let current = "";
    sections.each(function () {
      const sectionTop = $(this).offset().top;
      const sectionHeight = $(this).outerHeight();
      if ($(window).scrollTop() >= sectionTop - 200) {
        current = $(this).attr("id");
      }
    });

    $(".nav-list a").removeClass("active");
    if (current) {
      $('.nav-list a[href="#' + current + '"]').addClass("active");
    }
  });

  // ========================================
  // GSAP Scroll Animations - Reveal on Scroll
  // ========================================

  // Hero section animations
  gsap.from(".logo", {
    duration: 1,
    y: -30,
    opacity: 0,
    ease: "power3.out",
    delay: 0.2,
  });

  gsap.from(".nav-list li", {
    duration: 0.8,
    y: -20,
    opacity: 0,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.3,
  });

  gsap.from(".resume-btn", {
    duration: 0.8,
    scale: 0.8,
    opacity: 0,
    ease: "back.out(1.7)",
    delay: 0.5,
  });

  // Profile image animation
  gsap.from(".profile-image-wrapper", {
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 1.2,
    x: -100,
    opacity: 0,
    rotationY: -30,
    ease: "power3.out",
  });

  // Slogan content animation
  gsap.from(".slogan-content", {
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    x: 100,
    opacity: 0,
    ease: "power3.out",
    delay: 0.3,
  });

  gsap.from(".slogan-title", {
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: -30,
    opacity: 0,
    ease: "power3.out",
  });

  // Reading Section animations
  gsap.from(".reading-records", {
    scrollTrigger: {
      trigger: ".reading-section",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 60,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".reading-header", {
    scrollTrigger: {
      trigger: ".reading-section",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 30,
    opacity: 0,
    ease: "power3.out",
    delay: 0.2,
  });

  gsap.from(".reading-slider-container", {
    scrollTrigger: {
      trigger: ".reading-section",
      start: "top 65%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    scale: 0.95,
    opacity: 0,
    ease: "back.out(1.7)",
    delay: 0.3,
  });

  gsap.from(".reading-desc", {
    scrollTrigger: {
      trigger: ".reading-section",
      start: "top 60%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 30,
    opacity: 0,
    ease: "power3.out",
    delay: 0.5,
  });

  // Reading Slider functionality
  function initReadingSlider() {
    const $slides = $(".slide");
    const $dots = $(".dot");
    const $prevBtn = $(".slider-prev");
    const $nextBtn = $(".slider-next");
    const $currentSlideNum = $(".current-slide");
    const $totalSlidesNum = $(".total-slides");
    const totalSlides = $slides.length;
    let currentSlide = 1;
    let autoSlideInterval;

    // Update total slides count
    $totalSlidesNum.text(totalSlides);

    function goToSlide(slideNum) {
      if (slideNum < 1) slideNum = totalSlides;
      if (slideNum > totalSlides) slideNum = 1;

      currentSlide = slideNum;

      // Update slides
      $slides
        .removeClass("active")
        .filter(`[data-slide="${currentSlide}"]`)
        .addClass("active");

      // Update dots
      $dots
        .removeClass("active")
        .filter(`[data-slide="${currentSlide}"]`)
        .addClass("active");

      // Update counter
      $currentSlideNum.text(currentSlide);

      // Animate slide content
      const $activeSlide = $slides.filter(".active");
      gsap.fromTo(
        $activeSlide.find(".slide-content"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      );
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    // Event handlers
    $nextBtn.on("click", function () {
      nextSlide();
      resetAutoSlide();
    });

    $prevBtn.on("click", function () {
      prevSlide();
      resetAutoSlide();
    });

    $dots.on("click", function () {
      const slideNum = parseInt($(this).data("slide"));
      if (slideNum <= totalSlides) {
        goToSlide(slideNum);
        resetAutoSlide();
      }
    });

    // Auto slide
    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 5000); // 5 seconds
    }

    function resetAutoSlide() {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    }

    // Pause on hover
    $(".reading-slider-container")
      .on("mouseenter", function () {
        clearInterval(autoSlideInterval);
      })
      .on("mouseleave", function () {
        startAutoSlide();
      });

    // Start auto slide
    startAutoSlide();
  }

  // Initialize slider
  initReadingSlider();

  // Book image hover animation
  $(".book-image-wrapper")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.4,
        scale: 1.05,
        boxShadow: "0 15px 50px rgba(0, 0, 0, 0.2)",
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.4,
        scale: 1,
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
        ease: "power2.out",
      });
    });

  // Slide quote hover animation
  $(".slide-quote")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        paddingLeft: "25px",
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        paddingLeft: "20px",
        ease: "power2.out",
      });
    });

  // Education section animations
  gsap.from(".education-section .section-title", {
    scrollTrigger: {
      trigger: ".education-section",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    x: -50,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".education-left", {
    scrollTrigger: {
      trigger: ".education-section",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    x: -80,
    opacity: 0,
    ease: "power3.out",
    delay: 0.2,
  });

  gsap.from(".education-right", {
    scrollTrigger: {
      trigger: ".education-section",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    x: 80,
    opacity: 0,
    ease: "power3.out",
    delay: 0.4,
  });

  // Certifications section animations
  gsap.from(".certifications-section .section-title", {
    scrollTrigger: {
      trigger: ".certifications-section",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 30,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".cert-item", {
    scrollTrigger: {
      trigger: ".cert-list",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 60,
    opacity: 0,
    scale: 0.8,
    stagger: 0.15,
    ease: "back.out(1.7)",
  });

  // Footer animations
  gsap.from(".footer-text", {
    scrollTrigger: {
      trigger: ".footer",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 30,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".footer-sub", {
    scrollTrigger: {
      trigger: ".footer",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 30,
    opacity: 0,
    ease: "power3.out",
    delay: 0.2,
  });

  gsap.from(".contact-item", {
    scrollTrigger: {
      trigger: ".contact-list",
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 40,
    opacity: 0,
    stagger: 0.2,
    ease: "power3.out",
    delay: 0.3,
  });

  // ========================================
  // Project Section Animations
  // ========================================
  gsap.from(".project-header", {
    scrollTrigger: {
      trigger: ".project-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 60,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".project-item", {
    scrollTrigger: {
      trigger: ".project-list",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 1.2,
    y: 80,
    opacity: 0,
    stagger: 0.3,
    ease: "power3.out",
  });

  // Project card hover effects
  $(".project-card")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.5,
        y: -15,
        boxShadow: "0 40px 80px rgba(0,0,0,0.15)",
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.5,
        y: 0,
        boxShadow: "0 10px 60px rgba(0,0,0,0.08)",
        ease: "power2.out",
      });
    });

  // Color palette hover animation
  $(".color-item")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1.15,
        rotation: 5,
        ease: "back.out(1.7)",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1,
        rotation: 0,
        ease: "power2.out",
      });
    });

  // View button animation
  $(".view-btn")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1.1,
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1,
        ease: "power2.out",
      });
    });

  // ========================================
  // Parallax Scroll Effects
  // ========================================
  gsap.to(".profile-image-wrapper", {
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
    y: 100,
    ease: "none",
  });

  gsap.to(".slogan-content", {
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 1.5,
    },
    y: -50,
    ease: "none",
  });

  // ========================================
  // Mouse Move Parallax Effect (Hero Section)
  // ========================================
  const heroSection = $(".hero-section");
  const profileWrapper = $(".profile-image-wrapper");
  const sloganContent = $(".slogan-content");

  heroSection.on("mousemove", function (e) {
    const mouseX = (e.pageX - $(window).width() / 2) / $(window).width();
    const mouseY = (e.pageY - $(window).height() / 2) / $(window).height();

    gsap.to(profileWrapper, {
      duration: 0.5,
      x: mouseX * 20,
      y: mouseY * 20,
      rotationY: mouseX * 10,
      rotationX: -mouseY * 10,
      ease: "power2.out",
    });

    gsap.to(sloganContent, {
      duration: 0.5,
      x: -mouseX * 15,
      y: -mouseY * 15,
      ease: "power2.out",
    });
  });

  heroSection.on("mouseleave", function () {
    gsap.to(profileWrapper, {
      duration: 0.8,
      x: 0,
      y: 0,
      rotationY: -5,
      rotationX: 0,
      ease: "elastic.out(1, 0.5)",
    });

    gsap.to(sloganContent, {
      duration: 0.8,
      x: 0,
      y: 0,
      ease: "elastic.out(1, 0.5)",
    });
  });

  // ========================================
  // Certification Card Flip on Click
  // ========================================
  $(document).on("click", ".cert-item", function (e) {
    e.preventDefault();
    e.stopPropagation();

    const $card = $(this);
    const certType = $card.data("cert");
    const $certCard = $card.find(".cert-card");
    const $certBack = $card.find(".cert-back");
    const $certNameBack = $card.find(".cert-name-back");

    // Check if animation is in progress
    if ($card.data("animating")) return;
    $card.data("animating", true);

    // Toggle flip class
    const isFlipped = !$card.hasClass("flipped");
    $card.toggleClass("flipped");

    // Disable CSS transitions temporarily
    $certCard.css("transition", "none");

    if (isFlipped) {
      // Rotate to show back
      gsap.to($certCard, {
        rotationY: 180,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          $card.data("animating", false);
          $certCard.css("transition", "");
        },
      });

      // Animate the back content
      gsap.fromTo(
        $certNameBack,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, delay: 0.3, ease: "power2.out" },
      );

      // Set background color based on cert type
      const bgColors = {
        webdesign: "#c62828",
        photoshop: "#3b82f6",
        computer: "#d4a017",
        word: "#0f172a",
        realtor: "#fb7185",
      };

      gsap.to($certBack, {
        backgroundColor: bgColors[certType] || "#667eea",
        duration: 0.3,
        delay: 0.2,
      });
    } else {
      // Rotate back to show front
      gsap.to($certCard, {
        rotationY: 0,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          $card.data("animating", false);
          $certCard.css("transition", "");
        },
      });
    }
  });

  // ========================================
  // Certification Card Auto-Flip on Scroll
  // ========================================
  function flipCard($card, showBack) {
    const certType = $card.data("cert");
    const $certCard = $card.find(".cert-card");
    const $certBack = $card.find(".cert-back");
    const $certNameBack = $card.find(".cert-name-back");

    // Disable CSS transitions temporarily
    $certCard.css("transition", "none");

    if (showBack) {
      $card.addClass("flipped");
      // Rotate to show back
      gsap.to($certCard, {
        rotationY: 180,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          $certCard.css("transition", "");
        },
      });

      // Animate the back content
      gsap.fromTo(
        $certNameBack,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, delay: 0.3, ease: "power2.out" },
      );

      // Set background color based on cert type
      const bgColors = {
        webdesign: "#c62828",
        photoshop: "#3b82f6",
        computer: "#d4a017",
        word: "#0f172a",
        realtor: "#fb7185",
      };

      gsap.to($certBack, {
        backgroundColor: bgColors[certType] || "#667eea",
        duration: 0.3,
        delay: 0.2,
      });
    } else {
      $card.removeClass("flipped");
      // Rotate back to show front
      gsap.to($certCard, {
        rotationY: 0,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          $certCard.css("transition", "");
        },
      });
    }
  }

  // ScrollTrigger for each cert card
  $(".cert-item").each(function (index) {
    const $card = $(this);

    ScrollTrigger.create({
      trigger: $card,
      start: "top 60%",
      end: "bottom 40%",
      onEnter: () => {
        setTimeout(() => flipCard($card, true), index * 150);
      },
      onLeave: () => flipCard($card, false),
      onEnterBack: () => {
        setTimeout(() => flipCard($card, true), index * 150);
      },
      onLeaveBack: () => flipCard($card, false),
    });
  });

  // Note: Hover effects moved to CSS to avoid GSAP transform conflicts with flip animation

  // ========================================
  // Education Items Hover Effect
  // ========================================
  $(".edu-item")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        y: -10,
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        y: 0,
        boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
        ease: "power2.out",
      });
    });

  // ========================================
  // Skill List Items Stagger Animation
  // ========================================
  $(".skill-list li, .tech-list li")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        x: 10,
        color: "#e74c3c",
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        x: 0,
        color: "#555",
        ease: "power2.out",
      });
    });

  // ========================================
  // Contact Items Entrance Animation on Scroll
  // ========================================
  ScrollTrigger.batch(".contact-item", {
    onEnter: (batch) =>
      gsap.to(batch, {
        duration: 0.6,
        y: 0,
        opacity: 1,
        stagger: 0.15,
        ease: "power3.out",
        overwrite: true,
      }),
    start: "top 90%",
  });

  // ========================================
  // Team Project Section Animations
  // ========================================
  gsap.from(".team-project-header", {
    scrollTrigger: {
      trigger: ".team-project-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 60,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".team-hero", {
    scrollTrigger: {
      trigger: ".team-hero",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    duration: 1.2,
    y: 80,
    opacity: 0,
    scale: 0.95,
    ease: "power3.out",
  });

  gsap.from(".team-main > *", {
    scrollTrigger: {
      trigger: ".team-content",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 50,
    opacity: 0,
    stagger: 0.2,
    ease: "power3.out",
  });

  gsap.from(".team-sidebar > *", {
    scrollTrigger: {
      trigger: ".team-sidebar",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    x: 50,
    opacity: 0,
    stagger: 0.15,
    ease: "power3.out",
  });

  // Design color items hover animation
  $(".design-color-item")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1.1,
        y: -5,
        ease: "back.out(1.7)",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        scale: 1,
        y: 0,
        ease: "power2.out",
      });
    });

  // Wedding link hover animation
  $(".wedding-link-item")
    .on("mouseenter", function () {
      gsap.to($(this), {
        duration: 0.3,
        x: 5,
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.3,
        x: 0,
        ease: "power2.out",
      });
    });

  // ========================================
  // Section Background Parallax
  // ========================================
  gsap.utils.toArray(".section").forEach((section, i) => {
    gsap.to(section, {
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
      backgroundPosition: "50% 100%",
      ease: "none",
    });
  });

  // ========================================
  // Illustration Section Animations
  // ========================================
  gsap.from(".illustration-header", {
    scrollTrigger: {
      trigger: ".illustration-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 60,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".illustration-item", {
    scrollTrigger: {
      trigger: ".illustration-grid",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 80,
    opacity: 0,
    scale: 0.9,
    stagger: 0.1,
    ease: "power3.out",
  });

  // ========================================
  // Illustration Card Flip Functionality
  // ========================================

  // Click to flip
  $(document).on("click", ".illustration-item", function (e) {
    e.preventDefault();
    e.stopPropagation();

    const $card = $(this);
    const $illustCard = $card.find(".illustration-card");

    // Check if animation is in progress
    if ($card.data("animating")) return;
    $card.data("animating", true);

    // Toggle flip class
    const isFlipped = !$card.hasClass("flipped");
    $card.toggleClass("flipped");

    // Disable CSS transitions temporarily
    $illustCard.css("transition", "none");

    if (isFlipped) {
      // Rotate to show back
      gsap.to($illustCard, {
        rotationY: 180,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          $card.data("animating", false);
          $illustCard.css("transition", "");
        },
      });

      // Animate the back content
      gsap.fromTo(
        $card.find(".illust-back img"),
        { scale: 1.1, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.5, delay: 0.3, ease: "power2.out" },
      );
    } else {
      // Rotate back to show front
      gsap.to($illustCard, {
        rotationY: 0,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          $card.data("animating", false);
          $illustCard.css("transition", "");
        },
      });
    }
  });

  // Auto flip on scroll
  function flipIllustCard($card, showBack) {
    const $illustCard = $card.find(".illustration-card");

    // Disable CSS transitions temporarily
    $illustCard.css("transition", "none");

    if (showBack) {
      $card.addClass("flipped");
      // Rotate to show back
      gsap.to($illustCard, {
        rotationY: 180,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          $illustCard.css("transition", "");
        },
      });

      // Animate the back content
      gsap.fromTo(
        $card.find(".illust-back img"),
        { scale: 1.1, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.5, delay: 0.3, ease: "power2.out" },
      );
    } else {
      $card.removeClass("flipped");
      // Rotate back to show front
      gsap.to($illustCard, {
        rotationY: 0,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          $illustCard.css("transition", "");
        },
      });
    }
  }

  // ScrollTrigger for auto-flip each illustration card
  $(".illustration-item").each(function (index) {
    const $card = $(this);

    ScrollTrigger.create({
      trigger: $card,
      start: "top 60%",
      end: "bottom 40%",
      onEnter: () => flipIllustCard($card, true),
      onLeave: () => flipIllustCard($card, false),
      onEnterBack: () => flipIllustCard($card, true),
      onLeaveBack: () => flipIllustCard($card, false),
    });
  });

  // ========================================
  // Video Section Animations
  // ========================================
  gsap.from(".video-header", {
    scrollTrigger: {
      trigger: ".video-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 60,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".video-item", {
    scrollTrigger: {
      trigger: ".video-grid",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 60,
    opacity: 0,
    x: (i) => (i % 2 === 0 ? -50 : 50),
    stagger: 0.2,
    ease: "power3.out",
  });

  // Play button pulse animation
  gsap.to(".play-button", {
    scale: 1.05,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
    stagger: 0.3,
  });

  // Video card hover animation
  $(".video-card")
    .on("mouseenter", function () {
      gsap.to($(this).find(".play-button"), {
        duration: 0.3,
        scale: 1.2,
        backgroundColor: "#ffffff",
        ease: "back.out(1.7)",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this).find(".play-button"), {
        duration: 0.3,
        scale: 1,
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        ease: "power2.out",
      });
    });

  // ========================================
  // Initial Page Load Animation
  // ========================================
  const tl = gsap.timeline();

  tl.from("body", {
    duration: 0.5,
    opacity: 0,
    ease: "power2.out",
  }).from(
    ".header",
    {
      duration: 0.8,
      y: -100,
      opacity: 0,
      ease: "power3.out",
    },
    "-=0.3",
  );

  // ========================================
  // Responsive Check - Disable complex effects on mobile
  // ========================================
  function checkMobile() {
    return $(window).width() < 768;
  }

  if (checkMobile()) {
    // Kill ScrollTrigger instances for mobile performance
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.vars.scrub) {
        trigger.kill();
      }
    });

    // Simpler animations for mobile
    heroSection.off("mousemove mouseleave");
  }

  // ========================================
  // Window Resize Handler
  // ========================================
  let resizeTimer;
  $(window).on("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      ScrollTrigger.refresh();
    }, 250);
  });

  // ========================================
  // Resume Button Click Handler
  // ========================================
  $(".resume-btn").on("click", function (e) {
    e.preventDefault();
    alert("Resume download functionality would be implemented here.");
  });

  // ========================================
  // Certification Card 3D Tilt Effect
  // ========================================
  $(".cert-card")
    .on("mousemove", function (e) {
      if ($(this).parent().hasClass("flipped")) return;

      const card = $(this);
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      gsap.to(card, {
        duration: 0.3,
        rotationX: rotateX,
        rotationY: rotateY,
        transformPerspective: 1000,
        ease: "power2.out",
      });
    })
    .on("mouseleave", function () {
      gsap.to($(this), {
        duration: 0.5,
        rotationX: 0,
        rotationY: 0,
        ease: "elastic.out(1, 0.5)",
      });
    });

  console.log("Portfolio animations initialized successfully!");

  // Mobile menu toggle
  $(".menu-toggle").on("click", function (e) {
    e.preventDefault();
    const header = $(".header");
    header.toggleClass("nav-open");
    $(this).toggleClass("open");
    $("body").toggleClass("no-scroll", header.hasClass("nav-open"));
  });

  // Close mobile menu on nav link click or Escape
  $(".nav-list a").on("click", function () {
    $(".header").removeClass("nav-open");
    $(".menu-toggle").removeClass("open");
    $("body").removeClass("no-scroll");
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape") {
      $(".header").removeClass("nav-open");
      $(".menu-toggle").removeClass("open");
      $("body").removeClass("no-scroll");
    }
  });

  // ========================================
  // Number Guessing Game (Lab Section)
  // ========================================
  const game = {
    targetNumber: 0,
    attempts: 0,
    maxAttempts: 5,
    startTime: null,
    timerInterval: null,
    bestTime: localStorage.getItem("bestTime") || "-",

    init() {
      this.resetGame();
      this.bindEvents();
      this.updateBestTimeDisplay();
    },

    resetGame() {
      this.targetNumber = Math.floor(Math.random() * 100) + 1;
      this.attempts = 0;
      this.startTime = Date.now();
      this.hearts = 5;

      // Reset UI
      $(".game-input").val("").prop("disabled", false);
      $(".btn-confirm").prop("disabled", false).text("확인! ✎");
      $(".chances-count").text("5 / 5");
      $(".hearts").html("♥♥♥♥♡");
      $(".indicator").removeClass("active");
      $(".stat-value").first().text("0초");

      // Start timer
      if (this.timerInterval) clearInterval(this.timerInterval);
      this.timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
        $(".stat-row")
          .first()
          .find(".stat-value")
          .text(elapsed + "초");
      }, 1000);

      console.log("Target number:", this.targetNumber); // For debugging
    },

    bindEvents() {
      $(".btn-confirm").on("click", () => this.checkGuess());
      $(".btn-reset").on("click", () => this.resetGame());
      $(".game-input").on("keypress", (e) => {
        if (e.which === 13) this.checkGuess();
      });
      $(".arrow-up").on("click", () => this.adjustInput(1));
      $(".arrow-down").on("click", () => this.adjustInput(-1));
    },

    adjustInput(delta) {
      const input = $(".game-input");
      let val = parseInt(input.val()) || 50;
      val = Math.max(1, Math.min(100, val + delta));
      input.val(val);
    },

    checkGuess() {
      const input = $(".game-input");
      const guess = parseInt(input.val());

      if (!guess || guess < 1 || guess > 100) {
        alert("1부터 100 사이의 숫자를 입력하세요!");
        return;
      }

      this.attempts++;
      const remaining = this.maxAttempts - this.attempts;

      // Update hearts
      let heartsHTML = "";
      for (let i = 0; i < remaining; i++) heartsHTML += "♥";
      for (let i = 0; i < this.attempts; i++) heartsHTML += "♡";
      $(".hearts").html(heartsHTML);
      $(".chances-count").text(`${remaining} / 5`);

      // Check result
      if (guess === this.targetNumber) {
        this.gameWin();
      } else if (this.attempts >= this.maxAttempts) {
        this.gameLose();
      } else {
        // Show indicator
        $(".indicator").removeClass("active");
        if (guess < this.targetNumber) {
          $(".indicator.up").addClass("active");
          gsap.from(".indicator.up", {
            scale: 0.8,
            duration: 0.3,
            ease: "back.out(1.7)",
          });
        } else {
          $(".indicator.down").addClass("active");
          gsap.from(".indicator.down", {
            scale: 0.8,
            duration: 0.3,
            ease: "back.out(1.7)",
          });
        }
      }
    },

    gameWin() {
      clearInterval(this.timerInterval);
      $(".indicator").removeClass("active");
      $(".indicator.bingo").addClass("active");
      gsap.from(".indicator.bingo", {
        scale: 0.5,
        rotation: 360,
        duration: 0.5,
        ease: "back.out(1.7)",
      });

      // Update best time
      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      if (this.bestTime === "-" || elapsed < parseInt(this.bestTime)) {
        this.bestTime = elapsed;
        localStorage.setItem("bestTime", elapsed);
        this.updateBestTimeDisplay();
      }

      $(".btn-confirm").prop("disabled", true).text("성공! 🎉");
      $(".game-input").prop("disabled", true);

      // Confetti effect
      this.showConfetti();
    },

    gameLose() {
      clearInterval(this.timerInterval);
      $(".btn-confirm").prop("disabled", true).text("실패 😢");
      $(".game-input").prop("disabled", true);
      alert(`게임 오버! 정답은 ${this.targetNumber}였습니다.`);
    },

    updateBestTimeDisplay() {
      $(".stat-row")
        .eq(1)
        .find(".stat-value")
        .text(this.bestTime + (this.bestTime !== "-" ? "초" : ""));
    },

    showConfetti() {
      const colors = ["#e74c3c", "#3498db", "#f1c40f", "#2ecc71", "#9b59b6"];
      for (let i = 0; i < 50; i++) {
        const confetti = $('<div class="confetti"></div>');
        confetti.css({
          position: "fixed",
          width: "10px",
          height: "10px",
          background: colors[Math.floor(Math.random() * colors.length)],
          left: Math.random() * 100 + "%",
          top: "-10px",
          borderRadius: "50%",
          zIndex: 9999,
          pointerEvents: "none",
        });
        $("body").append(confetti);

        gsap.to(confetti, {
          y: window.innerHeight + 20,
          x: (Math.random() - 0.5) * 200,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: "power1.out",
          onComplete: () => confetti.remove(),
        });
      }
    },
  };

  // Initialize game when Lab section is visible
  ScrollTrigger.create({
    trigger: ".lab-section",
    start: "top 80%",
    onEnter: () => {
      if (!game.initialized) {
        game.init();
        game.initialized = true;
      }
    },
  });

  // Lab section animations
  gsap.from(".lab-badge", {
    scrollTrigger: {
      trigger: ".lab-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    y: 30,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".lab-title", {
    scrollTrigger: {
      trigger: ".lab-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 50,
    opacity: 0,
    delay: 0.2,
    ease: "power3.out",
  });

  gsap.from(".game-left > *", {
    scrollTrigger: {
      trigger: ".game-container",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    x: -50,
    opacity: 0,
    stagger: 0.2,
    ease: "power3.out",
  });

  gsap.from(".game-right", {
    scrollTrigger: {
      trigger: ".game-container",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    duration: 0.8,
    x: 50,
    opacity: 0,
    delay: 0.3,
    ease: "power3.out",
  });

  // Contact section animations
  gsap.from(".contact-section .hero-content", {
    scrollTrigger: {
      trigger: ".contact-section",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    duration: 1,
    y: 60,
    opacity: 0,
    ease: "power3.out",
  });

  gsap.from(".contact-info-item", {
    scrollTrigger: {
      trigger: ".contact-info-list",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    duration: 0.6,
    x: 30,
    opacity: 0,
    stagger: 0.15,
    ease: "power3.out",
  });
});
