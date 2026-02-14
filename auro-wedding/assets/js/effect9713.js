// Scroll reveal effect
window.addEventListener("DOMContentLoaded", () => {
	// Initialize Lenis (via window.Lenis)
	const lenis = new Lenis({
		duration: 1.2,
		smooth: true,
		easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
	});

	// Synchronize GSAP ScrollTrigger
	function raf(time) {
		lenis.raf(time);
		requestAnimationFrame(raf);
	}
	requestAnimationFrame(raf);

	lenis.on("scroll", ScrollTrigger.update);

	// lenis stop scrollbar navbar
	document.querySelectorAll('.navbar-nav-scroll').forEach(el => {
		el.addEventListener('wheel', e => e.stopPropagation());
		el.addEventListener('touchmove', e => e.stopPropagation());
	});

	// --- Fade In ---
	gsap.utils.toArray(".fadeIn").forEach((el) => {
		gsap.fromTo(
			el,
			{ opacity: 0, y: 50 },
			{
				opacity: 1,
				y: 0,
				scrollTrigger: {
					trigger: el,
					start: "top 80%",
					end: "bottom 60%",
					scrub: true,
				},
			}
		);
	});

	// --- Slide From Right ---
	gsap.utils.toArray(".slideLeft").forEach((el) => {
		gsap.fromTo(
			el,
			{ opacity: 0, x: 100 },
			{
				opacity: 1,
				x: 0,
				duration: 1.2,
				ease: "power3.out",
				scrollTrigger: {
					trigger: el,
					start: "top 80%",
					toggleActions: "play none none reverse",
				},
			}
		);
	});
	// --- Slide From Left ---
	gsap.utils.toArray(".slideRight").forEach((el) => {
		gsap.fromTo(
			el,
			{ opacity: 0, x: -100 },
			{
				opacity: 1,
				x: 0,
				duration: 1.2,
				ease: "power3.out",
				scrollTrigger: {
					trigger: el,
					start: "top 80%",
					toggleActions: "play none none reverse",
				},
			}
		);
	});
	// --- Slide From bottom ---
	gsap.utils.toArray(".slideBottom").forEach((el) => {
		gsap.fromTo(
			el,
			{ opacity: 0, y: -100 },
			{
				opacity: 1,
				y: 0,
				duration: 1.2,
				ease: "power3.out",
				scrollTrigger: {
					trigger: el,
					start: "top 80%",
					toggleActions: "play none none reverse",
				},
			}
		);
	});
	// --- Slide From top ---
	gsap.utils.toArray(".slideTop").forEach((el) => {
		gsap.fromTo(
			el,
			{ opacity: 0, y: 100 },
			{
				opacity: 1,
				y: 0,
				duration: 1.2,
				ease: "power3.out",
				stagger: 0.2,
				scrollTrigger: {
					trigger: el,
					start: "top 80%",
					toggleActions: "play none none reverse",
				},
			}
		);
	});

	// Slide From top multi item
	gsap.utils.toArray(".slideTops").forEach((row) => {
		const items = row.querySelectorAll(".slideTop-item");

		gsap.fromTo(
			items,
			{ opacity: 0, y: 100 },
			{
				opacity: 1,
				y: 0,
				duration: 1.2,
				ease: "power3.out",
				stagger: 0.2,
				scrollTrigger: {
					trigger: row,
					start: "top 80%",
					toggleActions: "play none none reverse",
				},
			}
		);
	});

	// wrap text node
	function wrapTextNodes(el) {
		el.childNodes.forEach((node) => {
			if (node.nodeType === Node.TEXT_NODE) {
				const text = node.textContent;
				const frag = document.createDocumentFragment();

				for (const char of text) {
					const span = document.createElement("span");
					span.textContent = char === " " ? "\u00A0" : char;
					frag.appendChild(span);
				}

				node.replaceWith(frag);
			} else if (node.nodeType === Node.ELEMENT_NODE) {
				wrapTextNodes(node);
			}
		});
	}

	// --- Text Reveal ---
	gsap.utils.toArray(".textReveal").forEach((el) => {
		wrapTextNodes(el);

		gsap.set(el.querySelectorAll("span"), {
			display: "inline-block",
			opacity: 0,
			transform: "translateY(100%)",
		});

		gsap.to(el.querySelectorAll("span"), {
			opacity: 1,
			y: 0,
			duration: 1.2,
			ease: "power3.out",
			stagger: 0.04,
			scrollTrigger: {
				trigger: el,
				start: "top 80%",
				toggleActions: "play none none reverse",
			},
		});
	});

	// Text fade
	// Defaults
	const DIST = 100; // px
	const DURATION = 1.6;
	const STAGGER = 0.04;

	// text fadeLeftIn: from left -> normal
	gsap.utils.toArray(".textFadeLeftIn").forEach((el) => {
		wrapTextNodes(el);

		const spans = Array.from(el.querySelectorAll("span"));
		if (!spans.length) return;

		const mode = el.dataset.mode || "preserve";
		const fromIndex = mode === "reveal" ? "end" : "start";

		gsap.fromTo(
			spans,
			{ x: -DIST, opacity: 0 },
			{
				x: 0,
				opacity: 1,
				duration: DURATION,
				ease: "power3.out",
				stagger: { each: STAGGER, from: fromIndex },
				scrollTrigger: {
					trigger: el,
					start: "top 85%",
					end: "bottom 20%",
					toggleActions: "play none none reverse",
				},
			}
		);
	});

	// text fadeRightIn
	gsap.utils.toArray(".textFadeRightIn").forEach((el) => {
		wrapTextNodes(el);

		const spans = Array.from(el.querySelectorAll("span"));
		if (!spans.length) return;
		const mode = el.dataset.mode || "preserve";
		const fromIndex = mode === "reveal" ? "end" : "start";

		gsap.fromTo(
			spans,
			{ x: DIST, opacity: 0 },
			{
				x: 0,
				opacity: 1,
				duration: DURATION,
				ease: "power3.out",
				stagger: { each: STAGGER, from: fromIndex },
				scrollTrigger: {
					trigger: el,
					start: "top 85%",
					end: "bottom 20%",
					toggleActions: "play none none reverse",
				},
			}
		);
	});

	// text fade words
	gsap.utils.toArray(".textFadeWords").forEach((el) => {
		const words = el.textContent.trim().split(" ");
		el.innerHTML = words.map((w) => `<span>${w}</span>`).join(" ");
		const spans = el.querySelectorAll("span");

		gsap.fromTo(
			spans,
			{ y: 20, opacity: 0 },
			{
				y: 0,
				opacity: 1,
				duration: 0.6,
				ease: "power3.out",
				stagger: { each: 0.08 },
				scrollTrigger: {
					trigger: el,
					start: "top 85%",
					end: "bottom 20%",
					toggleActions: "play none none reverse",
				},
			}
		);
	});

	// text slide up line
	gsap.utils.toArray(".textSlideUpLines").forEach((el) => {
		const lines = el.innerHTML.split("<br>");
		el.innerHTML = lines.map((line) => `<div class="line"><span>${line}</span></div>`).join("");

		gsap.set(el.querySelectorAll(".line"), {
			overflow: "hidden",
			display: "block",
		});
		gsap.set(el.querySelectorAll(".line span"), {
			display: "inline-block",
			y: "100%",
		});

		gsap.to(el.querySelectorAll(".line span"), {
			y: 0,
			duration: 0.8,
			ease: "power4.out",
			stagger: 0.12,
			scrollTrigger: {
				trigger: el,
				start: "top 85%",
				end: "bottom 20%",
				toggleActions: "play none none reverse",
			},
		});
	});

	// text reveal mask
	gsap.utils.toArray(".textRevealMask").forEach((el) => {
		el.style.position = "relative";
		const mask = document.createElement("div");
		mask.className = "mask";
		el.appendChild(mask);

		gsap.set(mask, {
			position: "absolute",
			top: 0,
			left: 0,
			width: "100%",
			height: "100%",
			background: getComputedStyle(document.body).backgroundColor || "#fff",
			transformOrigin: "left center",
		});

		gsap.fromTo(
			mask,
			{ scaleX: 1 },
			{
				scaleX: 0,
				duration: 1.2,
				ease: "power4.inOut",
				scrollTrigger: {
					trigger: el,
					start: "top 85%",
					end: "bottom 20%",
					toggleActions: "play reverse play reverse",
				},
			}
		);
	});
});

// --- Parallax Background ---
gsap.utils.toArray(".parallax").forEach((section) => {
	gsap.to(section, {
		backgroundPositionY: "0%",
		ease: "none",
		scrollTrigger: {
			trigger: section,
			start: "top bottom",
			end: "bottom top",
			scrub: true,
		},
	});
});
