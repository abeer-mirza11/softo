/*	Table OF Contents
==========================
- Navbar event
- Go to top
- Count down clock
- Friends show pictures
- Gallery
- Ajax Form
==========================
*/

// navbar event
document.addEventListener("DOMContentLoaded", function () {
	// collapse
	const navbar = document.querySelector(".navMain");
	const offcanvas = document.querySelector(".offcanvas");
	const navLinks = document.querySelectorAll(".navMain .nav-link");
	const btnLinks = document.querySelectorAll(".navMain a.btn");

	navLinks.forEach((link) => {
		link.addEventListener("click", function (e) {
			const targetId = this.getAttribute("href");

			if (targetId.startsWith("#") && targetId != "#") {
				e.preventDefault();
				const target = document.querySelector(targetId);
				const navbarHeight = navbar.offsetHeight;

				if (target != null) {
					const targetPosition =
						target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

					window.scrollTo({
						top: targetPosition,
						behavior: "smooth",
					});

					// Offcanvas
					if (offcanvas && offcanvas.classList.contains("show")) {
						const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
						if (bsOffcanvas) {
							bsOffcanvas.hide();
						}
					}
				}
			}
		});
	});
	btnLinks.forEach((link) => {
		link.addEventListener("click", function (e) {
			const targetId = this.getAttribute("href");

			if (targetId.startsWith("#") && targetId != "#") {
				e.preventDefault();
				const target = document.querySelector(targetId);
				const navbarHeight = navbar.offsetHeight;

				if (target != null) {
					const targetPosition =
						target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

					window.scrollTo({
						top: targetPosition,
						behavior: "smooth",
					});

					// Offcanvas
					if (offcanvas && offcanvas.classList.contains("show")) {
						const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
						if (bsOffcanvas) {
							bsOffcanvas.hide();
						}
					}
				}
			}
		});
	});

	// For dropdown item
	const dropdowns = document.querySelectorAll(".navMain .dropdown-item");
	dropdowns.forEach((link) => {
		link.addEventListener("click", function (e) {
			const targetId = this.getAttribute("href");

			if (targetId.startsWith("#") && targetId != "#") {
				e.preventDefault();
				const target = document.querySelector(targetId);
				const navbarHeight = navbar.offsetHeight;

				if (target != null) {
					const targetPosition =
						target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

					window.scrollTo({
						top: targetPosition,
						behavior: "smooth",
					});

					// Offcanvas
					if (offcanvas && offcanvas.classList.contains("show")) {
						const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
						if (bsOffcanvas) {
							bsOffcanvas.hide();
						}
					}
				}
			}
		});
	});

	// fixed top
	let lastScrollTop = 0;
	const navbarHeight = navbar.offsetHeight;
	window.addEventListener('scroll', function () {
		if (window.innerWidth < 1024) return;

		const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

		if (currentScroll > lastScrollTop && currentScroll > navbarHeight) {
			// scroll down
			navbar.classList.add('hide');
		} else {
			// scroll up
			navbar.classList.remove('hide');
		}

		lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
	});
});

//HIDE PRELOADER
function preloader() {
	if ($(".preloader").length) {
		$(".preloader")
			.delay(100)
			.fadeOut(500, function () { });
	}
}

// DOCUMENT LOADING
$(window).on("load", function () {
	preloader();
});

// GO TO TOP
if ($(".go-top").length) {
	var flagGT = false;
	$(window).scroll(function () {
		if ($(this).scrollTop() > 450 && flagGT == false) {
			flagGT = true;
			// show button
			$(".go-top").fadeIn();
		}
		if ($(this).scrollTop() < 400 && flagGT == true) {
			flagGT = false;
			// hide button
			$(".go-top").fadeOut();
		}
	});
	$(".go-top").click(function (e) {
		e.preventDefault();
		$("html, body").animate({ scrollTop: 0 }, 0);
	});
}

// COUNTDOWN CLOCK
if ($("#clock").length) {
	$("#clock").countdown("2028/12/20", function (event) {
		$("#cdDay").text(event.strftime("%D"));
		$("#cdHours").text(event.strftime("%H"));
		$("#cdMins").text(event.strftime("%M"));
		$("#cdSecs").text(event.strftime("%S"));
	});
}

// Friends show pictures
if ($(".friends").length) {
	const lightboxGallery = GLightbox({
		selector: ".friends .glightbox",
		touchNavigation: true,
		loop: true,
	});
}

// Gallery
if ($(".gallery").length) {
	const lightboxGallery = GLightbox({
		selector: ".gallery .glightbox",
		touchNavigation: true,
		loop: true,
	});
	lightboxGallery.on('open', () => {
		document.activeElement?.blur();
	});
}

// Ajax Form
if ($("#rsvpForm").length) {
	$("#rsvpForm").submit(function (e) {
		e.preventDefault();
		//
		ajaxFormRSVP(this);
	});
}

// function send form
var flagSend = false;
function ajaxFormRSVP(objForm) {
	if (!flagSend) {
		flagSend = true;
		urlAjax = "form/rsvp.php";
		var fdata = new FormData(objForm);

		$.ajax({
			url: urlAjax,
			type: "post",
			datatype: "json",
			processData: false,
			contentType: false,
			data: fdata,
			beforeSend: function (xhr) {
				$("body").append(
					'<div id="ajaxLoading" class="text-center position-fixed top-50 start-50 translate-middle w-100 h-100" style="background-color:rgba(255,255,255,.55);z-index:9999;"><div class="position-absolute top-50 start-50 translate-middle"><div class="spinner-border text-cus-primary" role="status"><span class="visually-hidden">Loading...</span></div></div></div>'
				);
			},
			success: function (result) {
				$("#ajaxLoading").remove();

				var data = null;
				try {
					data = JSON.parse(result);
				} catch (e) {
					data = false;
				}

				if (data) {
					if (data.status === "success") {
						let msg = '<p class="alert alert-success">' + data.message + "</p>";
						$(".rsvpMsg").html(msg);
						$("#rsvpForm")[0].reset();
					} else {
						let msg = '<p class="alert alert-danger">' + data.message + "</p>";
						$(".rsvpMsg").html(msg);
					}
				}

				flagSend = false;
			},
		});
	}
}

// Reload page on resize to fix layout issues
let resizeTimeout;
let lastWidth = window.innerWidth;
window.addEventListener("resize", () => {
	clearTimeout(resizeTimeout);
	resizeTimeout = setTimeout(() => {
		if (Math.abs(window.innerWidth - lastWidth) > 50) {
			window.location.reload();
		}
	}, 400);
});