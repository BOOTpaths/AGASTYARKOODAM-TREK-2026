/**
 * BOOTpaths Agasthyarkoodam Trek 2026 Script File
 * Contains: Mobile navigation, ScrollSpy, Trail Map toggle, Pricing & Deposit Calculator,
 * Decathlon checklist progress tracker, Month batch selector, and Form validations.
 */

document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================
       1. Navigation & Header Settings
       ========================================== */
    const header = document.querySelector(".main-header");
    const mobileNavToggle = document.getElementById("mobileNavToggle");
    const mobileNavOverlay = document.getElementById("mobileNavOverlay");
    const mobileNavClose = document.getElementById("mobileNavClose");
    const mobileLinks = document.querySelectorAll(".mobile-link");
    const navLinks = document.querySelectorAll(".nav-link");

    // Header scroll background changes
    window.addEventListener("scroll", () => {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
        if (document.querySelector(".hero-section")) {
            highlightNavLink();
        }
    });

    // Mobile Menu Toggle
    mobileNavToggle.addEventListener("click", () => {
        mobileNavOverlay.classList.add("open");
    });

    const closeMobileMenu = () => {
        mobileNavOverlay.classList.remove("open");
    };

    mobileNavClose.addEventListener("click", closeMobileMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    // ScrollSpy: Highlight active menu item based on current section
    const sections = document.querySelectorAll("section[id]");
    
    function highlightNavLink() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // offset header height
            const sectionId = current.getAttribute("id");
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add("active");
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove("active");
            }
        });
    }

    /* ==========================================
       2. Interactive 3-Day Trail Map
       ========================================== */
    const trailBtns = document.querySelectorAll(".timeline-nav-btn");
    const trailPanes = document.querySelectorAll(".timeline-day-pane");

    trailBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active classes
            trailBtns.forEach(b => b.classList.remove("active"));
            trailPanes.forEach(p => p.classList.remove("active"));

            // Add active to current button
            btn.classList.add("active");

            // Show matching pane
            const targetDay = btn.getAttribute("data-day");
            const targetPane = document.getElementById(`pane-day${targetDay}`);
            if (targetPane) {
                targetPane.classList.add("active");
            }
        });
    });




    /* ==========================================
       4. Decathlon Gear Checklist Progress
       ========================================== */
    const gearCheckboxes = document.querySelectorAll(".gear-chk");
    const gearProgressFill = document.getElementById("gearProgress");
    const progressText = document.getElementById("progressText");

    function updateGearProgress() {
        const totalItems = gearCheckboxes.length;
        let checkedCount = 0;
        
        gearCheckboxes.forEach(chk => {
            if (chk.checked) {
                checkedCount++;
            }
        });

        const percentage = totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;
        if (gearProgressFill) {
            gearProgressFill.style.width = `${percentage}%`;
        }
        if (progressText) {
            progressText.textContent = `${checkedCount}/${totalItems} items ready`;

            // Style updates based on completion status
            if (percentage === 100) {
                progressText.style.color = "var(--color-green-light)";
            } else {
                progressText.style.color = "var(--color-accent)";
            }
        }
    }

    gearCheckboxes.forEach(chk => {
        chk.addEventListener("change", updateGearProgress);
    });

    // Initialize checklist progress
    updateGearProgress();


    /* ==========================================
       5. Month Batch Selector
       ========================================== */
    const monthBtns = document.querySelectorAll(".month-tab-btn");
    const monthPanes = document.querySelectorAll(".batch-month-pane");

    monthBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active status
            monthBtns.forEach(b => b.classList.remove("active"));
            monthPanes.forEach(p => p.classList.remove("active"));

            // Add active to clicked tab
            btn.classList.add("active");

            // Display matching month pane
            const monthCode = btn.getAttribute("data-month");
            const targetPane = document.getElementById(`pane-${monthCode}`);
            if (targetPane) {
                targetPane.classList.add("active");
            }
        });
    });


    /* ==========================================
       6. Inquiry Form Validation & Submission
       ========================================== */
    const inquiryForm = document.getElementById("inquiryForm");
    const successBox = document.getElementById("formSuccessMessage");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/; // standard Indian phone validation (10 digits starting with 6-9)

    function validateField(inputEl, condition) {
        const group = inputEl.closest(".form-group");
        if (condition) {
            group.classList.remove("error");
            return true;
        } else {
            group.classList.add("error");
            return false;
        }
    }

    if (inquiryForm) {
        inquiryForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const nameEl = document.getElementById("usrName");
            const phoneEl = document.getElementById("usrPhone");
            const emailEl = document.getElementById("usrEmail");
            const msgEl = document.getElementById("usrMsg");

            // Validate individual fields
            const isNameValid = validateField(nameEl, nameEl.value.trim().length > 0);
            const isPhoneValid = validateField(phoneEl, phoneRegex.test(phoneEl.value.trim()));
            const isEmailValid = validateField(emailEl, emailRegex.test(emailEl.value.trim()));
            const isMsgValid = validateField(msgEl, msgEl.value.trim().length > 0);

            if (isNameValid && isPhoneValid && isEmailValid && isMsgValid) {
                const name = nameEl.value.trim();
                const phone = phoneEl.value.trim();
                const email = emailEl.value.trim();
                const message = msgEl.value.trim();

                const waText = `🏔️ *Agasthyarkoodam Trek Inquiry*\n\n` +
                               `👤 *Name:* ${name}\n` +
                               `📞 *Phone:* ${phone}\n` +
                               `✉️ *Email:* ${email}\n\n` +
                               `💬 *Inquiry Details:* ${message}`;

                const encodedText = encodeURIComponent(waText);
                const waUrl = `https://wa.me/919446102200?text=${encodedText}`;

                // Show success locally and open WhatsApp
                inquiryForm.style.display = "none";
                successBox.style.display = "block";
                window.location.href = waUrl;

                // Reset form details after a timeout
                setTimeout(() => {
                    inquiryForm.reset();
                    inquiryForm.style.display = "block";
                    successBox.style.display = "none";
                }, 6000);
            }
        });
    }

    // Realtime input cleanups (remove error style on typing)
    const inputs = [
        document.getElementById("usrName"),
        document.getElementById("usrPhone"),
        document.getElementById("usrEmail"),
        document.getElementById("usrMsg")
    ];

    inputs.forEach(input => {
        if (input) {
            input.addEventListener("input", () => {
                const group = input.closest(".form-group");
                if (group && input.value.trim().length > 0) {
                    group.classList.remove("error");
                }
            });
        }
    });

    /* ==========================================
       7. Gallery Category Filters & Lightbox Viewer
       ========================================== */
    const filterBtns = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-section .gallery-item");

    if (filterBtns.length > 0 && galleryItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                // Set active class on buttons
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const filterValue = btn.getAttribute("data-filter");

                galleryItems.forEach(item => {
                    if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
                        item.classList.remove("hide");
                    } else {
                        item.classList.add("hide");
                    }
                });
            });
        });
    }

    // Lightbox modal elements
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    // Only set up lightbox if the modal exists in DOM
    if (lightbox) {
        let activeImages = [];
        let currentIndex = 0;

        // Collect visible gallery items for modal slide indexing
        function updateActiveImages() {
            activeImages = Array.from(galleryItems).filter(item => !item.classList.contains("hide"));
        }

        function showImage(index) {
            if (index < 0) index = activeImages.length - 1;
            if (index >= activeImages.length) index = 0;
            currentIndex = index;

            const selectedItem = activeImages[currentIndex];
            if (!selectedItem) return;
            const img = selectedItem.querySelector(".gallery-img");
            const title = selectedItem.querySelector(".gallery-overlay h4");
            const desc = selectedItem.querySelector(".gallery-overlay p");

            if (lightboxImg && img) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
            }
            if (lightboxTitle) {
                lightboxTitle.textContent = title ? title.textContent : "";
            }
            if (lightboxDesc) {
                lightboxDesc.textContent = desc ? desc.textContent : "";
            }
        }

        // Attach click handlers to items
        galleryItems.forEach(item => {
            item.addEventListener("click", () => {
                updateActiveImages();
                const index = activeImages.indexOf(item);
                if (index !== -1) {
                    showImage(index);
                    lightbox.classList.add("open");
                    document.body.style.overflow = "hidden"; // Prevent background scroll
                }
            });
        });

        // Close lightbox function
        const closeLightbox = () => {
            lightbox.classList.remove("open");
            document.body.style.overflow = ""; // Re-enable scroll
        };

        if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

        // Backdrop click close
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Slide controls
        if (lightboxPrev) {
            lightboxPrev.addEventListener("click", (e) => {
                e.stopPropagation();
                showImage(currentIndex - 1);
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener("click", (e) => {
                e.stopPropagation();
                showImage(currentIndex + 1);
            });
        }

        // Keyboard controls
        document.addEventListener("keydown", (e) => {
            if (!lightbox.classList.contains("open")) return;
            
            if (e.key === "Escape") {
                closeLightbox();
            } else if (e.key === "ArrowLeft") {
                showImage(currentIndex - 1);
            } else if (e.key === "ArrowRight") {
                showImage(currentIndex + 1);
            }
        });
    }

});
