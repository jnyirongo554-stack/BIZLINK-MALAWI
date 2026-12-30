/* =====================================================
   BIZLINK MALAWI
   Main JavaScript File
===================================================== */


/* =====================================================
   1. WAIT FOR HTML TO LOAD
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("BizLink Malawi is running successfully!");


    /* =================================================
       2. HOMEPAGE SEARCH FUNCTIONALITY
    ================================================= */

    const searchForm = document.querySelector(".search-form");
    const searchInput = searchForm
        ? searchForm.querySelector("input")
        : null;

    if (searchForm && searchInput) {

        // Create a message area for search results
        const searchMessage = document.createElement("p");

        searchMessage.setAttribute("aria-live", "polite");

        searchMessage.style.marginTop = "15px";
        searchMessage.style.fontSize = "13px";
        searchMessage.style.color = "#d8b46a";

        searchForm.insertAdjacentElement(
            "afterend",
            searchMessage
        );


        searchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const searchTerm = searchInput.value
                .trim()
                .toLowerCase();

            if (searchTerm === "") {

                searchMessage.textContent =
                    "Please enter something to search.";

                searchInput.focus();

                return;
            }

            const searchableCards = document.querySelectorAll(
                ".overview-card, .product-card"
            );

            let matches = 0;

            searchableCards.forEach(function (card) {

                const cardText = card.textContent.toLowerCase();

                if (cardText.includes(searchTerm)) {

                    card.style.display = "";

                    matches++;

                } else {

                    card.style.display = "none";

                }

            });


            if (matches > 0) {

                searchMessage.textContent =
                    matches + " matching result(s) found.";

                const firstMatch = document.querySelector(
                    ".overview-card:not([style*='display: none']), " +
                    ".product-card:not([style*='display: none'])"
                );

                if (firstMatch) {

                    firstMatch.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }

            } else {

                searchMessage.textContent =
                    "No matching results found. Try another search.";

            }

        });


        // Restore all cards when the search is cleared
        searchInput.addEventListener("input", function () {

            if (searchInput.value.trim() === "") {

                searchableCards = document.querySelectorAll(
                    ".overview-card, .product-card"
                );

                searchableCards.forEach(function (card) {

                    card.style.display = "";

                });

                searchMessage.textContent = "";

            }

        });

    }


    /* =================================================
       3. SCROLL REVEAL ANIMATIONS
    ================================================= */

    const animatedElements = document.querySelectorAll(
        ".overview-card, .product-card, " +
        ".supplier-content, .registration-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        animatedElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    /* =================================================
       4. BUTTON INTERACTIONS
    ================================================= */

    const actionButtons = document.querySelectorAll(
        ".register-button, " +
        ".hero-actions a, " +
        ".section-button"
    );

    actionButtons.forEach(function (button) {

        button.addEventListener("mouseenter", function () {

            button.style.transition = "all 0.2s ease";

        });

    });


    /* =================================================
       5. SMOOTH SCROLLING FOR INTERNAL LINKS
    ================================================= */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });


    /* =================================================
       6. BASIC FORM VALIDATION
    ================================================= */

    const forms = document.querySelectorAll(
        "form:not(.search-form)"
    );

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            const requiredFields = form.querySelectorAll(
                "[required]"
            );

            let formIsValid = true;

            requiredFields.forEach(function (field) {

                if (!field.value.trim()) {

                    formIsValid = false;

                    field.style.borderColor = "#e05252";

                } else {

                    field.style.borderColor = "";

                }

            });


            if (!formIsValid) {

                event.preventDefault();

                alert("Please complete all required fields.");

            }

        });

    });


    /* =================================================
       7. CURRENT YEAR IN FOOTER
    ================================================= */

    const currentYear = document.querySelector(".current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =================================================
       8. BACK TO TOP BUTTON
    ================================================= */

    const backToTop = document.createElement("button");

    backToTop.innerHTML = "&#8593;";

    backToTop.setAttribute("aria-label", "Back to top");

    backToTop.id = "backToTop";

    backToTop.style.position = "fixed";
    backToTop.style.bottom = "25px";
    backToTop.style.right = "25px";
    backToTop.style.width = "45px";
    backToTop.style.height = "45px";
    backToTop.style.border = "none";
    backToTop.style.borderRadius = "50%";
    backToTop.style.background = "#15965d";
    backToTop.style.color = "#ffffff";
    backToTop.style.fontSize = "22px";
    backToTop.style.cursor = "pointer";
    backToTop.style.display = "none";
    backToTop.style.zIndex = "999";
    backToTop.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";

    document.body.appendChild(backToTop);


    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            backToTop.style.display = "block";

        } else {

            backToTop.style.display = "none";

        }

    });


    backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });
    // CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        const feedback = document.getElementById("contactFormMessage");

        if (!name || !email || !subject || !message) {

            feedback.textContent = "Please complete all required fields.";
            feedback.style.color = "#dc3545";

            return;
        }

        feedback.textContent =
            "Your form has been validated successfully. Message submission will be available when the backend is connected.";

        feedback.style.color = "#198754";

        contactForm.reset();

    });

}

// LOGIN PASSWORD VISIBILITY

const toggleLoginPassword = document.getElementById("toggleLoginPassword");

if (toggleLoginPassword) {

    toggleLoginPassword.addEventListener("click", function() {

        const passwordInput = document.getElementById("loginPassword");

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            toggleLoginPassword.textContent = "Hide";
            toggleLoginPassword.setAttribute("aria-label", "Hide password");

        } else {

            passwordInput.type = "password";
            toggleLoginPassword.textContent = "Show";
            toggleLoginPassword.setAttribute("aria-label", "Show password");

        }

    });

}


// LOGIN FORM

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();

        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        if (!email || !password) {

            message.textContent = "Please enter your email and password.";
            message.style.color = "#dc3545";

            return;

        }

        message.textContent =
            "Your details have been validated. Actual login will work once the backend authentication system is connected.";

        message.style.color = "#198754";

    });

}



// =====================================
// BIZLINK REGISTRATION
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const accountType = document.getElementById("accountType");
    const businessNameGroup = document.getElementById("businessNameGroup");
    const businessName = document.getElementById("businessName");

    const registerPassword = document.getElementById("registerPassword");
    const confirmPassword = document.getElementById("confirmPassword");

    const registerMessage = document.getElementById("registerMessage");

    // Show business name when necessary
    accountType.addEventListener("change", function () {

        const selectedType = accountType.value;

        if (selectedType === "business" || selectedType === "supplier") {

            businessNameGroup.hidden = false;
            businessName.required = true;

        } else {

            businessNameGroup.hidden = true;
            businessName.required = false;
            businessName.value = "";

        }

    });


    // Password visibility controls
    const toggleRegisterPassword =
        document.getElementById("toggleRegisterPassword");

    const toggleConfirmPassword =
        document.getElementById("toggleConfirmPassword");


    toggleRegisterPassword.addEventListener("click", function () {

        const isHidden = registerPassword.type === "password";

        registerPassword.type = isHidden ? "text" : "password";
        toggleRegisterPassword.textContent = isHidden ? "Hide" : "Show";

    });


    toggleConfirmPassword.addEventListener("click", function () {

        const isHidden = confirmPassword.type === "password";

        confirmPassword.type = isHidden ? "text" : "password";
        toggleConfirmPassword.textContent = isHidden ? "Hide" : "Show";

    });


    // Registration form validation
    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        registerMessage.textContent = "";
        registerMessage.className = "form-message";

        if (registerPassword.value.length < 8) {

            registerMessage.textContent =
                "Your password must contain at least 8 characters.";

            registerMessage.classList.add("error");
            return;

        }


        if (registerPassword.value !== confirmPassword.value) {

            registerMessage.textContent =
                "Your passwords do not match.";

            registerMessage.classList.add("error");
            return;

        }


        if (
            (accountType.value === "business" ||
             accountType.value === "supplier") &&
            !businessName.value.trim()
        ) {

            registerMessage.textContent =
                "Please enter your business name.";

            registerMessage.classList.add("error");
            return;

        }


        registerMessage.textContent =
            "Your information has passed frontend validation. Account creation will be enabled after backend integration.";

        registerMessage.classList.add("success");

    });

}

// =====================================
// FORGOT PASSWORD
// =====================================

const forgotPasswordForm =
    document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {

    const recoveryEmail =
        document.getElementById("recoveryEmail");

    const forgotPasswordMessage =
        document.getElementById("forgotPasswordMessage");


    forgotPasswordForm.addEventListener("submit", function(event) {

        event.preventDefault();

        forgotPasswordMessage.textContent =
            "Your email has passed frontend validation. Password recovery will be available after backend integration.";

        forgotPasswordMessage.className =
            "form-message success";

    });

}

// =====================================
// DASHBOARD SIDEBAR
// =====================================

const sidebarToggle = document.getElementById("sidebarToggle");

const dashboardSidebar = document.getElementById("dashboardSidebar");

if (sidebarToggle && dashboardSidebar) {

    sidebarToggle.addEventListener("click", function () {

        dashboardSidebar.classList.toggle("sidebar-open");

    });

    // Close sidebar when clicking outside it
    document.addEventListener("click", function (event) {

        const clickedInsideSidebar =
            dashboardSidebar.contains(event.target);

        const clickedToggle =
            sidebarToggle.contains(event.target);

        if (
            window.innerWidth <= 900 &&
            !clickedInsideSidebar &&
            !clickedToggle
        ) {
            dashboardSidebar.classList.remove("sidebar-open");
        }

    });

}

// =====================================
// BUSINESS DASHBOARD SIDEBAR
// =====================================

const businessSidebarToggle =
    document.getElementById("businessSidebarToggle");

const businessSidebar =
    document.getElementById("businessSidebar");

if (businessSidebarToggle && businessSidebar) {

    businessSidebarToggle.addEventListener("click", function () {

        businessSidebar.classList.toggle("sidebar-open");

    });

    document.addEventListener("click", function (event) {

        const clickedInside =
            businessSidebar.contains(event.target);

        const clickedButton =
            businessSidebarToggle.contains(event.target);

        if (
            window.innerWidth <= 900 &&
            !clickedInside &&
            !clickedButton
        ) {
            businessSidebar.classList.remove("sidebar-open");
        }

    });

}
// =====================================
// SUPPLIER DASHBOARD SIDEBAR
// =====================================

const supplierSidebarToggle =
    document.getElementById("supplierSidebarToggle");

const supplierSidebar =
    document.getElementById("supplierSidebar");

if (supplierSidebarToggle && supplierSidebar) {

    supplierSidebarToggle.addEventListener("click", function () {

        supplierSidebar.classList.toggle("sidebar-open");

    });

    document.addEventListener("click", function (event) {

        const clickedInside =
            supplierSidebar.contains(event.target);

        const clickedButton =
            supplierSidebarToggle.contains(event.target);

        if (
            window.innerWidth <= 900 &&
            !clickedInside &&
            !clickedButton
        ) {

            supplierSidebar.classList.remove("sidebar-open");

        }

    });

}
/* =========================================
   ADD PRODUCT FUNCTIONALITY
========================================= */

const addProductForm = document.getElementById("addProductForm");

if (addProductForm) {

    const productImageInput = document.getElementById("productImage");
    const productImagePreview = document.getElementById("productImagePreview");
    const addProductMessage = document.getElementById("addProductMessage");


    // PRODUCT IMAGE PREVIEW

    productImageInput.addEventListener("change", function () {

        const selectedImage = this.files[0];

        if (!selectedImage) {
            productImagePreview.hidden = true;
            return;
        }

        if (!selectedImage.type.startsWith("image/")) {

            addProductMessage.textContent = "Please select a valid image file.";
            addProductMessage.className = "form-message error";

            this.value = "";
            productImagePreview.hidden = true;

            return;
        }

        if (selectedImage.size > 5 * 1024 * 1024) {

            addProductMessage.textContent = "Image size must not exceed 5MB.";
            addProductMessage.className = "form-message error";

            this.value = "";
            productImagePreview.hidden = true;

            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {

            productImagePreview.src = event.target.result;
            productImagePreview.hidden = false;

        };

        reader.readAsDataURL(selectedImage);

        addProductMessage.textContent = "";
        addProductMessage.className = "form-message";

    });


    // PRODUCT FORM SUBMISSION

    addProductForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const productName = document.getElementById("productName").value.trim();
        const productPrice = Number(document.getElementById("productPrice").value);
        const productQuantity = Number(document.getElementById("productQuantity").value);
        const productDescription = document.getElementById("productDescription").value.trim();

        if (
            !productName ||
            !productDescription ||
            productPrice < 0 ||
            productQuantity < 1 ||
            !productImageInput.files.length
        ) {

            addProductMessage.textContent = "Please complete all required fields correctly.";
            addProductMessage.className = "form-message error";

            return;
        }

        addProductMessage.textContent =
            "Your product information has passed the frontend validation. Connect the backend to save and publish this product.";

        addProductMessage.className = "form-message success";

        console.log("Product form validated successfully.");

    });

}

/* =========================================
   ADD SERVICE FUNCTIONALITY
========================================= */

const addServiceForm = document.getElementById("addServiceForm");

if (addServiceForm) {

    const serviceImageInput = document.getElementById("serviceImage");

    const serviceImagePreview = document.getElementById("serviceImagePreview");

    const addServiceMessage = document.getElementById("addServiceMessage");


    // SERVICE IMAGE PREVIEW

    serviceImageInput.addEventListener("change", function () {

        const selectedImage = this.files[0];

        if (!selectedImage) {

            serviceImagePreview.hidden = true;
            return;

        }

        if (!selectedImage.type.startsWith("image/")) {

            addServiceMessage.textContent =
                "Please select a valid image file.";

            addServiceMessage.className = "form-message error";

            this.value = "";
            serviceImagePreview.hidden = true;

            return;

        }

        if (selectedImage.size > 5 * 1024 * 1024) {

            addServiceMessage.textContent =
                "Image size must not exceed 5MB.";

            addServiceMessage.className = "form-message error";

            this.value = "";
            serviceImagePreview.hidden = true;

            return;

        }

        const reader = new FileReader();

        reader.onload = function (event) {

            serviceImagePreview.src = event.target.result;

            serviceImagePreview.hidden = false;

        };

        reader.readAsDataURL(selectedImage);

        addServiceMessage.textContent = "";
        addServiceMessage.className = "form-message";

    });


    // SERVICE FORM SUBMISSION

    addServiceForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const serviceName = document.getElementById("serviceName").value.trim();

        const serviceDescription = document.getElementById("serviceDescription").value.trim();

        const servicePrice = document.getElementById("servicePrice").value;

        const pricingType = document.getElementById("pricingType").value;


        if (!serviceName || !serviceDescription || !pricingType) {

            addServiceMessage.textContent =
                "Please complete all required fields.";

            addServiceMessage.className = "form-message error";

            return;

        }


        if (servicePrice !== "" && Number(servicePrice) < 0) {

            addServiceMessage.textContent =
                "Please enter a valid service price.";

            addServiceMessage.className = "form-message error";

            return;

        }


        addServiceMessage.textContent =
            "Your service information has passed frontend validation. Connect the backend to save and publish this service.";

        addServiceMessage.className = "form-message success";


        console.log("Service form validated successfully.");

    });

}
/* =========================================
   EDIT BUSINESS PROFILE
========================================= */

const businessProfileForm = document.getElementById("businessProfileForm");

if (businessProfileForm) {

    const businessLogoInput = document.getElementById("businessLogo");

    const businessLogoPreview = document.getElementById("businessLogoPreview");

    const businessLogoPlaceholder = document.getElementById("businessLogoPlaceholder");

    const businessProfileMessage = document.getElementById("businessProfileMessage");


    // BUSINESS LOGO PREVIEW

    businessLogoInput.addEventListener("change", function () {

        const selectedLogo = this.files[0];

        if (!selectedLogo) {
            businessLogoPreview.hidden = true;
            businessLogoPlaceholder.hidden = false;
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(selectedLogo.type)) {

            businessProfileMessage.textContent =
                "Please upload a JPG, PNG or WEBP image.";

            businessProfileMessage.className = "form-message error";

            this.value = "";

            return;
        }

        if (selectedLogo.size > 5 * 1024 * 1024) {

            businessProfileMessage.textContent =
                "The logo must not exceed 5MB.";

            businessProfileMessage.className = "form-message error";

            this.value = "";

            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {

            businessLogoPreview.src = event.target.result;

            businessLogoPreview.hidden = false;

            businessLogoPlaceholder.hidden = true;

        };

        reader.readAsDataURL(selectedLogo);

        businessProfileMessage.textContent = "";

        businessProfileMessage.className = "form-message";

    });


    // SAVE BUSINESS PROFILE

    businessProfileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const businessName =
            document.getElementById("businessName").value.trim();

        const businessDescription =
            document.getElementById("businessDescription").value.trim();

        const businessEmail =
            document.getElementById("businessEmail").value.trim();

        const businessPhone =
            document.getElementById("businessPhone").value.trim();


        if (
            !businessName ||
            !businessDescription ||
            !businessEmail ||
            !businessPhone
        ) {

            businessProfileMessage.textContent =
                "Please complete all required fields.";

            businessProfileMessage.className = "form-message error";

            return;

        }


        if (!businessProfileForm.checkValidity()) {

            businessProfileForm.reportValidity();

            return;

        }


        businessProfileMessage.textContent =
            "Your business profile has passed validation. Backend integration is required to save your information.";

        businessProfileMessage.className = "form-message success";

        console.log("Business profile validated successfully.");

    });

}

/* =========================================
   BUSINESS VERIFICATION
========================================= */

const businessVerificationForm =
    document.getElementById("businessVerificationForm");

if (businessVerificationForm) {

    const verificationMessage =
        document.getElementById("verificationMessage");

    const verificationFileFields = [
        document.getElementById("registrationDocument"),
        document.getElementById("taxDocument"),
        document.getElementById("identityDocument")
    ];


    // VALIDATE DOCUMENT FILES

    verificationFileFields.forEach(function (fileInput) {

        fileInput.addEventListener("change", function () {

            const selectedFile = this.files[0];

            if (!selectedFile) {
                return;
            }

            const allowedTypes = [
                "application/pdf",
                "image/jpeg",
                "image/png"
            ];

            if (!allowedTypes.includes(selectedFile.type)) {

                verificationMessage.textContent =
                    "Only PDF, JPG and PNG documents are accepted.";

                verificationMessage.className =
                    "form-message error";

                this.value = "";

                return;
            }

            if (selectedFile.size > 5 * 1024 * 1024) {

                verificationMessage.textContent =
                    "Each document must not exceed 5MB.";

                verificationMessage.className =
                    "form-message error";

                this.value = "";

                return;
            }

            verificationMessage.textContent = "";

            verificationMessage.className = "form-message";

        });

    });


    // FORM SUBMISSION

    businessVerificationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!businessVerificationForm.checkValidity()) {

            businessVerificationForm.reportValidity();

            return;

        }

        const registrationFile =
            document.getElementById("registrationDocument").files[0];

        const identityFile =
            document.getElementById("identityDocument").files[0];


        if (!registrationFile || !identityFile) {

            verificationMessage.textContent =
                "Please upload your business registration certificate and identity document.";

            verificationMessage.className =
                "form-message error";

            return;

        }


        verificationMessage.textContent =
            "Your application has passed frontend validation. Backend integration is required to securely submit your documents for review.";

        verificationMessage.className =
            "form-message success";


        console.log("Business verification form validated successfully.");

    });

}


/* =====================================
   MANAGE ORDERS FUNCTIONALITY
===================================== */

const ordersTableBody = document.getElementById("ordersTableBody");

if (ordersTableBody) {

    const orderSearch = document.getElementById("orderSearch");
    const orderStatusFilter = document.getElementById("orderStatusFilter");
    const paymentStatusFilter = document.getElementById("paymentStatusFilter");
    const ordersEmptyMessage = document.getElementById("ordersEmptyMessage");

    const orderModal = document.getElementById("orderModal");
    const closeOrderModal = document.getElementById("closeOrderModal");

    const orderRows = Array.from(ordersTableBody.querySelectorAll("tr"));

    let selectedOrderRow = null;


    // FILTER ORDERS

    function filterOrders() {

        const searchValue = orderSearch.value.toLowerCase().trim();

        const selectedStatus = orderStatusFilter.value;
        const selectedPayment = paymentStatusFilter.value;

        let visibleOrders = 0;

        orderRows.forEach(row => {

            const rowText = row.textContent.toLowerCase();

            const rowStatus = row.dataset.status;
            const rowPayment = row.dataset.payment;

            const matchesSearch = rowText.includes(searchValue);

            const matchesStatus =
                selectedStatus === "all" ||
                rowStatus === selectedStatus;

            const matchesPayment =
                selectedPayment === "all" ||
                rowPayment === selectedPayment;

            const shouldDisplay =
                matchesSearch &&
                matchesStatus &&
                matchesPayment;

            row.style.display = shouldDisplay ? "" : "none";

            if (shouldDisplay) {
                visibleOrders++;
            }

        });

        ordersEmptyMessage.hidden = visibleOrders !== 0;

    }


    orderSearch.addEventListener("input", filterOrders);

    orderStatusFilter.addEventListener("change", filterOrders);

    paymentStatusFilter.addEventListener("change", filterOrders);


    // UPDATE STATISTICS

    function updateOrderStatistics() {

        const counts = {
            Pending: 0,
            Processing: 0,
            Completed: 0
        };

        orderRows.forEach(row => {

            if (counts[row.dataset.status] !== undefined) {
                counts[row.dataset.status]++;
            }

        });

        document.getElementById("totalOrders").textContent =
            orderRows.length.toString().padStart(2, "0");

        document.getElementById("pendingOrders").textContent =
            counts.Pending.toString().padStart(2, "0");

        document.getElementById("processingOrders").textContent =
            counts.Processing.toString().padStart(2, "0");

        document.getElementById("completedOrders").textContent =
            counts.Completed.toString().padStart(2, "0");

    }


    // OPEN ORDER DETAILS

    ordersTableBody.addEventListener("click", function(event) {

        const button = event.target.closest(".order-action-button");

        if (!button) return;

        selectedOrderRow = button.closest("tr");

        const cells = selectedOrderRow.querySelectorAll("td");

        document.getElementById("modalOrderNumber").textContent =
            cells[0].textContent;

        document.getElementById("modalCustomer").textContent =
            cells[1].textContent.trim();

        document.getElementById("modalAmount").textContent =
            cells[3].textContent;

        document.getElementById("modalPayment").textContent =
            cells[4].textContent.trim();

        document.getElementById("modalStatus").textContent =
            selectedOrderRow.dataset.status;

        document.getElementById("updateOrderStatus").value =
            selectedOrderRow.dataset.status;

        document.getElementById("orderUpdateMessage").textContent = "";

        orderModal.classList.add("active");
        orderModal.setAttribute("aria-hidden", "false");

    });


    // CLOSE MODAL

    closeOrderModal.addEventListener("click", function() {

        orderModal.classList.remove("active");
        orderModal.setAttribute("aria-hidden", "true");

    });


    orderModal.addEventListener("click", function(event) {

        if (event.target === orderModal) {

            orderModal.classList.remove("active");
            orderModal.setAttribute("aria-hidden", "true");

        }

    });


    // SAVE ORDER STATUS

    document.getElementById("saveOrderStatus")
        .addEventListener("click", function() {

            if (!selectedOrderRow) return;

            const newStatus =
                document.getElementById("updateOrderStatus").value;

            const statusCell = selectedOrderRow.querySelector(".order-status");

            selectedOrderRow.dataset.status = newStatus;

            statusCell.textContent = newStatus;

            statusCell.className =
                "order-status " + newStatus.toLowerCase();

            document.getElementById("modalStatus").textContent =
                newStatus;

            document.getElementById("orderUpdateMessage").textContent =
                "Order status updated in this browser session.";

            updateOrderStatistics();

            filterOrders();

        });


    // INITIALISE STATISTICS

    updateOrderStatistics();

}


// SIDEBAR TOGGLE

const ordersSidebar = document.getElementById("ordersSidebar");

const ordersSidebarToggle =
    document.getElementById("ordersSidebarToggle");

if (ordersSidebar && ordersSidebarToggle) {

    ordersSidebarToggle.addEventListener("click", function() {

        const isOpen = ordersSidebar.classList.toggle("active");

        ordersSidebarToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });

}

/* =====================================
   CUSTOMER ENQUIRIES FUNCTIONALITY
===================================== */

const enquiriesList = document.getElementById("enquiryList");

if (enquiriesList) {

    const enquiryItems = Array.from(
        enquiriesList.querySelectorAll(".enquiry-item")
    );

    const enquirySearch = document.getElementById("enquirySearch");
    const enquiryStatusFilter = document.getElementById("enquiryStatusFilter");

    const enquiryEmptyMessage =
        document.getElementById("enquiriesEmptyMessage");

    const enquiryEmptyDetails =
        document.getElementById("enquiryEmptyDetails");

    const enquiryDetailContent =
        document.getElementById("enquiryDetailContent");

    let selectedEnquiry = null;


    // UPDATE ENQUIRY STATISTICS

    function updateEnquiryStatistics() {

        const counts = {
            Unread: 0,
            Replied: 0,
            Resolved: 0
        };

        enquiryItems.forEach(item => {

            if (counts[item.dataset.status] !== undefined) {
                counts[item.dataset.status]++;
            }

        });

        document.getElementById("totalEnquiries").textContent =
            enquiryItems.length.toString().padStart(2, "0");

        document.getElementById("unreadEnquiries").textContent =
            counts.Unread.toString().padStart(2, "0");

        document.getElementById("repliedEnquiries").textContent =
            counts.Replied.toString().padStart(2, "0");

        document.getElementById("resolvedEnquiries").textContent =
            counts.Resolved.toString().padStart(2, "0");

    }


    // FILTER ENQUIRIES

    function filterEnquiries() {

        const searchValue = enquirySearch.value.toLowerCase().trim();

        const selectedStatus = enquiryStatusFilter.value;

        let visibleCount = 0;

        enquiryItems.forEach(item => {

            const searchableText = (
                item.dataset.name + " " +
                item.dataset.subject + " " +
                item.dataset.message
            ).toLowerCase();

            const matchesSearch =
                searchableText.includes(searchValue);

            const matchesStatus =
                selectedStatus === "all" ||
                item.dataset.status === selectedStatus;

            const visible = matchesSearch && matchesStatus;

            item.style.display = visible ? "flex" : "none";

            if (visible) {
                visibleCount++;
            }

        });

        enquiryEmptyMessage.hidden = visibleCount !== 0;

    }


    enquirySearch.addEventListener("input", filterEnquiries);

    enquiryStatusFilter.addEventListener("change", filterEnquiries);


    // UPDATE ENQUIRY BADGE

    function updateEnquiryBadge(item) {

        const badge = item.querySelector(".enquiry-badge");

        const status = item.dataset.status;

        badge.textContent = status;

        badge.className = "enquiry-badge";

        if (status === "Unread") {
            badge.classList.add("unread-badge");
        } else if (status === "Read") {
            badge.classList.add("read-badge");
        } else if (status === "Replied") {
            badge.classList.add("replied-badge");
        } else if (status === "Resolved") {
            badge.classList.add("resolved-badge");
        }

    }


    // DISPLAY ENQUIRY DETAILS

    function showEnquiryDetails(item) {

        selectedEnquiry = item;

        enquiryItems.forEach(enquiry => {
            enquiry.classList.remove("selected");
        });

        item.classList.add("selected");

        document.getElementById("detailSubject").textContent =
            item.dataset.subject;

        document.getElementById("detailName").textContent =
            item.dataset.name;

        document.getElementById("detailDate").textContent =
            item.dataset.date;

        document.getElementById("detailEmail").textContent =
            item.dataset.email;

        document.getElementById("detailPhone").textContent =
            item.dataset.phone;

        document.getElementById("detailMessage").textContent =
            item.dataset.message;

        document.getElementById("detailAvatar").textContent =
            item.querySelector(".enquiry-avatar").textContent;

        document.getElementById("detailStatus").textContent =
            item.dataset.status;

        document.getElementById("detailStatus").className =
            "enquiry-badge";

        const status = item.dataset.status;

        if (status === "Unread") {
            document.getElementById("detailStatus").classList.add("unread-badge");
        } else if (status === "Read") {
            document.getElementById("detailStatus").classList.add("read-badge");
        } else if (status === "Replied") {
            document.getElementById("detailStatus").classList.add("replied-badge");
        } else {
            document.getElementById("detailStatus").classList.add("resolved-badge");
        }

        // Mark unread messages as read when opened.

        if (item.dataset.status === "Unread") {

            item.dataset.status = "Read";

            updateEnquiryBadge(item);

            updateEnquiryStatistics();

            filterEnquiries();

            document.getElementById("detailStatus").textContent = "Read";

            document.getElementById("detailStatus").className =
                "enquiry-badge read-badge";

        }

        enquiryEmptyDetails.hidden = true;
        enquiryDetailContent.hidden = false;

        document.getElementById("enquiryReply").value = "";

        document.getElementById("enquiryActionMessage").textContent = "";

    }


    // CLICK ON ENQUIRY

    enquiriesList.addEventListener("click", function(event) {

        const item = event.target.closest(".enquiry-item");

        if (!item || item.style.display === "none") return;

        showEnquiryDetails(item);

    });


    // SEND REPLY

    document.getElementById("sendEnquiryReply")
        .addEventListener("click", function() {

            if (!selectedEnquiry) return;

            const reply = document.getElementById("enquiryReply").value.trim();

            const message =
                document.getElementById("enquiryActionMessage");

            if (!reply) {

                message.style.color = "#b91c1c";

                message.textContent =
                    "Please write a response before sending.";

                return;

            }

            selectedEnquiry.dataset.status = "Replied";

            updateEnquiryBadge(selectedEnquiry);

            updateEnquiryStatistics();

            document.getElementById("detailStatus").textContent =
                "Replied";

            document.getElementById("detailStatus").className =
                "enquiry-badge replied-badge";

            document.getElementById("enquiryReply").value = "";

            message.style.color = "#15803d";

            message.textContent =
                "Response validated. Connect the messaging backend to deliver it to the customer.";

            filterEnquiries();

        });


    // MARK AS RESOLVED

    document.getElementById("resolveEnquiry")
        .addEventListener("click", function() {

            if (!selectedEnquiry) return;

            selectedEnquiry.dataset.status = "Resolved";

            updateEnquiryBadge(selectedEnquiry);

            updateEnquiryStatistics();

            document.getElementById("detailStatus").textContent =
                "Resolved";

            document.getElementById("detailStatus").className =
                "enquiry-badge resolved-badge";

            const message =
                document.getElementById("enquiryActionMessage");

            message.style.color = "#15803d";

            message.textContent =
                "Enquiry marked as resolved in this browser session.";

            filterEnquiries();

        });


    // INITIALISE

    updateEnquiryStatistics();

}


// SIDEBAR TOGGLE

const enquiriesSidebar =
    document.getElementById("enquiriesSidebar");

const enquiriesSidebarToggle =
    document.getElementById("enquiriesSidebarToggle");

if (enquiriesSidebar && enquiriesSidebarToggle) {

    enquiriesSidebarToggle.addEventListener("click", function() {

        const isOpen =
            enquiriesSidebar.classList.toggle("active");

        enquiriesSidebarToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });

}

/* =========================================
   CUSTOMER MANAGEMENT
========================================= */

const customerSearch = document.getElementById("customerSearch");

const customerStatusFilter = document.getElementById(
    "customerStatusFilter"
);

const customerTableBody = document.getElementById(
    "customerTableBody"
);

const customerNoResults = document.getElementById(
    "customerNoResults"
);

const visibleCustomerCount = document.getElementById(
    "visibleCustomerCount"
);

const customerModal = document.getElementById("customerModal");

const closeCustomerModal = document.getElementById(
    "closeCustomerModal"
);


// CUSTOMER SEARCH AND FILTER

if (
    customerSearch &&
    customerStatusFilter &&
    customerTableBody
) {

    const customerRows = Array.from(
        customerTableBody.querySelectorAll("tr")
    );

    function filterCustomers() {

        const searchValue = customerSearch.value
            .toLowerCase()
            .trim();

        const selectedStatus = customerStatusFilter.value;

        let visibleCount = 0;

        customerRows.forEach(function (row) {

            const name = row.dataset.name.toLowerCase();

            const email = row.dataset.email.toLowerCase();

            const phone = row.dataset.phone.toLowerCase();

            const status = row.dataset.status;

            const matchesSearch =
                name.includes(searchValue) ||
                email.includes(searchValue) ||
                phone.includes(searchValue);

            const matchesStatus =
                selectedStatus === "all" ||
                status === selectedStatus;

            if (matchesSearch && matchesStatus) {

                row.style.display = "";

                visibleCount++;

            } else {

                row.style.display = "none";

            }

        });


        visibleCustomerCount.textContent = visibleCount;

        customerNoResults.hidden = visibleCount !== 0;

        customerTableBody.style.display =
            visibleCount === 0 ? "none" : "";

    }


    customerSearch.addEventListener("input", filterCustomers);

    customerStatusFilter.addEventListener(
        "change",
        filterCustomers
    );

}


// VIEW CUSTOMER DETAILS

if (customerTableBody && customerModal) {

    customerTableBody.addEventListener("click", function (event) {

        const viewButton = event.target.closest(
            "[data-view-customer]"
        );

        if (!viewButton) {
            return;
        }

        const row = viewButton.closest("tr");

        if (!row) {
            return;
        }

        const customerName = row.dataset.name;

        const initials = customerName
            .split(" ")
            .map(name => name.charAt(0))
            .join("")
            .substring(0, 2);

        document.getElementById(
            "modalCustomerAvatar"
        ).textContent = initials;

        document.getElementById(
            "modalCustomerName"
        ).textContent = customerName;

        document.getElementById(
            "modalCustomerEmail"
        ).textContent = row.dataset.email;

        document.getElementById(
            "modalCustomerPhone"
        ).textContent = row.dataset.phone;

        document.getElementById(
            "modalCustomerLocation"
        ).textContent = row.dataset.location;

        document.getElementById(
            "modalCustomerOrders"
        ).textContent = row.dataset.orders;

        document.getElementById(
            "modalCustomerPurchases"
        ).textContent =
            "MWK " + Number(row.dataset.purchases).toLocaleString();

        document.getElementById(
            "modalCustomerStatus"
        ).textContent = row.dataset.status;

        customerModal.classList.add("show");

        customerModal.setAttribute("aria-hidden", "false");

    });

}


// CLOSE CUSTOMER MODAL

if (closeCustomerModal && customerModal) {

    closeCustomerModal.addEventListener("click", function () {

        customerModal.classList.remove("show");

        customerModal.setAttribute("aria-hidden", "true");

    });


    customerModal.addEventListener("click", function (event) {

        if (event.target === customerModal) {

            customerModal.classList.remove("show");

            customerModal.setAttribute("aria-hidden", "true");

        }

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            customerModal.classList.remove("show");

            customerModal.setAttribute("aria-hidden", "true");

        }

    });

}


// CUSTOMER DASHBOARD SIDEBAR

const customerSidebarToggle = document.getElementById(
    "customerSidebarToggle"
);

const customerSidebar = document.getElementById(
    "customerSidebar"
);

if (customerSidebarToggle && customerSidebar) {

    customerSidebarToggle.addEventListener("click", function () {

        const isOpen = customerSidebar.classList.toggle("active");

        customerSidebarToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}

/* =========================================
   BIZLINK MALAWI - ADMIN DASHBOARD
========================================= */

// ADMIN SIDEBAR
const adminSidebar = document.getElementById("adminSidebar");
const adminSidebarToggle = document.getElementById("adminSidebarToggle");

if (adminSidebar && adminSidebarToggle) {

    adminSidebarToggle.addEventListener("click", function () {
        adminSidebar.classList.toggle("active");
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener("click", function (event) {

        const clickedInsideSidebar = adminSidebar.contains(event.target);
        const clickedToggle = adminSidebarToggle.contains(event.target);

        if (
            window.innerWidth <= 768 &&
            !clickedInsideSidebar &&
            !clickedToggle
        ) {
            adminSidebar.classList.remove("active");
        }

    });

}


// ADMIN DASHBOARD CURRENT YEAR
const adminCurrentYear = document.querySelector(
    ".admin-dashboard-page .current-year"
);

if (adminCurrentYear) {
    adminCurrentYear.textContent = new Date().getFullYear();
}


// ADMIN SIDEBAR NAVIGATION
const adminNavigationLinks = document.querySelectorAll(
    ".admin-sidebar .dashboard-navigation .dashboard-link"
);

adminNavigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (link.getAttribute("href").startsWith("#")) {

            adminNavigationLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

            if (window.innerWidth <= 768 && adminSidebar) {
                adminSidebar.classList.remove("active");
            }

        }

    });

});


// ADMIN DASHBOARD EMPTY STATE CHECK
const adminUsersTable = document.getElementById("adminUsersTable");

if (adminUsersTable && adminUsersTable.children.length === 0) {

    adminUsersTable.innerHTML = `
        <tr>
            <td colspan="4" class="admin-empty-cell">
                No registered users available yet.
            </td>
        </tr>
    `;

}


const adminOrdersTable = document.getElementById("adminOrdersTable");

if (adminOrdersTable && adminOrdersTable.children.length === 0) {

    adminOrdersTable.innerHTML = `
        <tr>
            <td colspan="5" class="admin-empty-cell">
                No orders available yet.
            </td>
        </tr>
    `;

}

/* =========================================
   ADMIN USER MANAGEMENT
========================================= */

const adminUserSearch = document.getElementById("adminUserSearch");

const adminUserTypeFilter = document.getElementById(
    "adminUserTypeFilter"
);

const adminUserStatusFilter = document.getElementById(
    "adminUserStatusFilter"
);

const adminUsersManagementTable = document.getElementById(
    "adminUsersManagementTable"
);

const adminUserEmptyState = document.getElementById(
    "adminUserEmptyState"
);

const adminUserResults = document.getElementById(
    "adminUserResults"
);


// USER DATA
// This array will later be populated from the database.

let adminUsers = [];


// DISPLAY USERS
function displayAdminUsers(users) {

    if (!adminUsersManagementTable) return;

    adminUsersManagementTable.innerHTML = "";

    if (users.length === 0) {

        adminUserEmptyState.style.display = "block";

        if (adminUserResults) {
            adminUserResults.textContent = "Showing 0 users";
        }

        return;
    }

    adminUserEmptyState.style.display = "none";

    users.forEach(function (user) {

        const row = document.createElement("tr");

        const userCell = document.createElement("td");
        userCell.textContent = user.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = user.email;

        const phoneCell = document.createElement("td");
        phoneCell.textContent = user.phone;

        const typeCell = document.createElement("td");
        typeCell.textContent = user.type;

        const statusCell = document.createElement("td");
        statusCell.textContent = user.status;

        const dateCell = document.createElement("td");
        dateCell.textContent = user.date;

        const actionCell = document.createElement("td");
        actionCell.textContent = "—";

        row.appendChild(userCell);
        row.appendChild(emailCell);
        row.appendChild(phoneCell);
        row.appendChild(typeCell);
        row.appendChild(statusCell);
        row.appendChild(dateCell);
        row.appendChild(actionCell);

        adminUsersManagementTable.appendChild(row);

    });

    if (adminUserResults) {
        adminUserResults.textContent =
            `Showing ${users.length} users`;
    }

}


// FILTER USERS
function filterAdminUsers() {

    if (!adminUserSearch) return;

    const searchValue = adminUserSearch.value
        .toLowerCase()
        .trim();

    const selectedType = adminUserTypeFilter.value;

    const selectedStatus = adminUserStatusFilter.value;

    const filteredUsers = adminUsers.filter(function (user) {

        const matchesSearch =
            user.name.toLowerCase().includes(searchValue) ||
            user.email.toLowerCase().includes(searchValue) ||
            user.phone.toLowerCase().includes(searchValue);

        const matchesType =
            selectedType === "" ||
            user.type === selectedType;

        const matchesStatus =
            selectedStatus === "" ||
            user.status === selectedStatus;

        return matchesSearch && matchesType && matchesStatus;

    });

    displayAdminUsers(filteredUsers);

}


// SEARCH EVENT
if (adminUserSearch) {

    adminUserSearch.addEventListener(
        "input",
        filterAdminUsers
    );

}


// ACCOUNT TYPE FILTER
if (adminUserTypeFilter) {

    adminUserTypeFilter.addEventListener(
        "change",
        filterAdminUsers
    );

}


// ACCOUNT STATUS FILTER
if (adminUserStatusFilter) {

    adminUserStatusFilter.addEventListener(
        "change",
        filterAdminUsers
    );

}


// INITIAL DISPLAY
if (adminUsersManagementTable) {

    displayAdminUsers(adminUsers);

}

/* =========================================
   ADMIN BUSINESS APPROVALS
========================================= */

// ELEMENTS
const businessApplicationSearch = document.getElementById(
    "businessApplicationSearch"
);

const businessCategoryFilter = document.getElementById(
    "businessCategoryFilter"
);

const businessApplicationStatusFilter = document.getElementById(
    "businessApplicationStatusFilter"
);

const businessApplicationsTable = document.getElementById(
    "businessApplicationsTable"
);

const businessApplicationsEmptyState = document.getElementById(
    "businessApplicationsEmptyState"
);

const businessApplicationResults = document.getElementById(
    "businessApplicationResults"
);


// STATISTICS
const totalBusinessApplications = document.getElementById(
    "totalBusinessApplications"
);

const pendingBusinessApplications = document.getElementById(
    "pendingBusinessApplications"
);

const approvedBusinessApplications = document.getElementById(
    "approvedBusinessApplications"
);

const rejectedBusinessApplications = document.getElementById(
    "rejectedBusinessApplications"
);


// APPLICATION DATA
// Real applications will eventually come from the database.

let businessApplications = [];


// DISPLAY APPLICATIONS
function displayBusinessApplications(applications) {

    if (!businessApplicationsTable) return;

    businessApplicationsTable.innerHTML = "";

    if (applications.length === 0) {

        businessApplicationsEmptyState.style.display = "block";

        if (businessApplicationResults) {
            businessApplicationResults.textContent =
                "Showing 0 applications";
        }

        return;
    }

    businessApplicationsEmptyState.style.display = "none";

    applications.forEach(function (application) {

        const row = document.createElement("tr");

        const businessCell = document.createElement("td");
        businessCell.textContent = application.name;

        const registrationCell = document.createElement("td");
        registrationCell.textContent = application.registrationNumber;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = application.category;

        const districtCell = document.createElement("td");
        districtCell.textContent = application.district;

        const dateCell = document.createElement("td");
        dateCell.textContent = application.date;

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");
        statusBadge.classList.add("business-status");

        if (application.status === "Pending") {
            statusBadge.classList.add("pending");
        } else if (application.status === "Under Review") {
            statusBadge.classList.add("review");
        } else if (application.status === "Approved") {
            statusBadge.classList.add("approved");
        } else if (application.status === "Rejected") {
            statusBadge.classList.add("rejected");
        }

        statusBadge.textContent = application.status;
        statusCell.appendChild(statusBadge);

        const actionCell = document.createElement("td");
        actionCell.textContent = "—";

        row.appendChild(businessCell);
        row.appendChild(registrationCell);
        row.appendChild(categoryCell);
        row.appendChild(districtCell);
        row.appendChild(dateCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        businessApplicationsTable.appendChild(row);

    });

    if (businessApplicationResults) {
        businessApplicationResults.textContent =
            `Showing ${applications.length} applications`;
    }

}


// FILTER APPLICATIONS
function filterBusinessApplications() {

    if (!businessApplicationSearch) return;

    const searchValue = businessApplicationSearch.value
        .toLowerCase()
        .trim();

    const selectedCategory = businessCategoryFilter.value;

    const selectedStatus = businessApplicationStatusFilter.value;

    const filteredApplications = businessApplications.filter(
        function (application) {

            const matchesSearch =
                application.name.toLowerCase().includes(searchValue) ||
                application.registrationNumber.toLowerCase().includes(searchValue);

            const matchesCategory =
                selectedCategory === "" ||
                application.category === selectedCategory;

            const matchesStatus =
                selectedStatus === "" ||
                application.status === selectedStatus;

            return matchesSearch &&
                   matchesCategory &&
                   matchesStatus;

        }
    );

    displayBusinessApplications(filteredApplications);

}


// SEARCH EVENT
if (businessApplicationSearch) {

    businessApplicationSearch.addEventListener(
        "input",
        filterBusinessApplications
    );

}


// CATEGORY FILTER
if (businessCategoryFilter) {

    businessCategoryFilter.addEventListener(
        "change",
        filterBusinessApplications
    );

}


// STATUS FILTER
if (businessApplicationStatusFilter) {

    businessApplicationStatusFilter.addEventListener(
        "change",
        filterBusinessApplications
    );

}


// UPDATE STATISTICS
function updateBusinessApplicationStatistics() {

    const total = businessApplications.length;

    const pending = businessApplications.filter(
        application => application.status === "Pending"
    ).length;

    const approved = businessApplications.filter(
        application => application.status === "Approved"
    ).length;

    const rejected = businessApplications.filter(
        application => application.status === "Rejected"
    ).length;

    if (totalBusinessApplications) {
        totalBusinessApplications.textContent = total;
    }

    if (pendingBusinessApplications) {
        pendingBusinessApplications.textContent = pending;
    }

    if (approvedBusinessApplications) {
        approvedBusinessApplications.textContent = approved;
    }

    if (rejectedBusinessApplications) {
        rejectedBusinessApplications.textContent = rejected;
    }

}


// INITIALISE PAGE
if (businessApplicationsTable) {

    displayBusinessApplications(businessApplications);

    updateBusinessApplicationStatistics();

}

/* =========================================
   ADMIN PRODUCT LISTINGS
========================================= */

// ELEMENTS
const adminProductSearch = document.getElementById(
    "adminProductSearch"
);

const adminProductCategoryFilter = document.getElementById(
    "adminProductCategoryFilter"
);

const adminProductStatusFilter = document.getElementById(
    "adminProductStatusFilter"
);

const adminProductsTable = document.getElementById(
    "adminProductsTable"
);

const adminProductsEmptyState = document.getElementById(
    "adminProductsEmptyState"
);

const adminProductResults = document.getElementById(
    "adminProductResults"
);


// STATISTICS
const adminTotalProducts = document.getElementById(
    "adminTotalProducts"
);

const adminPendingProducts = document.getElementById(
    "adminPendingProducts"
);

const adminPublishedProducts = document.getElementById(
    "adminPublishedProducts"
);

const adminRemovedProducts = document.getElementById(
    "adminRemovedProducts"
);


// PRODUCT DATA
// Actual products will be retrieved from the database later.

let adminProducts = [];


// DISPLAY PRODUCTS
function displayAdminProducts(products) {

    if (!adminProductsTable) return;

    adminProductsTable.innerHTML = "";

    if (products.length === 0) {

        adminProductsEmptyState.style.display = "block";

        if (adminProductResults) {
            adminProductResults.textContent = "Showing 0 products";
        }

        return;
    }

    adminProductsEmptyState.style.display = "none";

    products.forEach(function (product) {

        const row = document.createElement("tr");

        // PRODUCT NAME
        const productCell = document.createElement("td");
        productCell.textContent = product.name;

        // SELLER
        const sellerCell = document.createElement("td");
        sellerCell.textContent = product.seller;

        // CATEGORY
        const categoryCell = document.createElement("td");
        categoryCell.textContent = product.category;

        // PRICE
        const priceCell = document.createElement("td");
        priceCell.textContent = Number(product.price).toLocaleString();

        // LOCATION
        const locationCell = document.createElement("td");
        locationCell.textContent = product.location;

        // DATE
        const dateCell = document.createElement("td");
        dateCell.textContent = product.date;

        // STATUS
        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.classList.add("product-status");

        if (product.status === "Pending") {
            statusBadge.classList.add("pending");
        }

        if (product.status === "Published") {
            statusBadge.classList.add("published");
        }

        if (product.status === "Removed") {
            statusBadge.classList.add("removed");
        }

        statusBadge.textContent = product.status;

        statusCell.appendChild(statusBadge);

        // ACTION
        const actionCell = document.createElement("td");
        actionCell.textContent = "—";

        // APPEND CELLS
        row.appendChild(productCell);
        row.appendChild(sellerCell);
        row.appendChild(categoryCell);
        row.appendChild(priceCell);
        row.appendChild(locationCell);
        row.appendChild(dateCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        adminProductsTable.appendChild(row);

    });

    if (adminProductResults) {
        adminProductResults.textContent =
            `Showing ${products.length} products`;
    }

}


// FILTER PRODUCTS
function filterAdminProducts() {

    if (!adminProductSearch) return;

    const searchValue = adminProductSearch.value
        .toLowerCase()
        .trim();

    const selectedCategory = adminProductCategoryFilter.value;

    const selectedStatus = adminProductStatusFilter.value;

    const filteredProducts = adminProducts.filter(function (product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.seller.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "" ||
            product.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "" ||
            product.status === selectedStatus;

        return matchesSearch &&
               matchesCategory &&
               matchesStatus;

    });

    displayAdminProducts(filteredProducts);

}


// SEARCH EVENT
if (adminProductSearch) {

    adminProductSearch.addEventListener(
        "input",
        filterAdminProducts
    );

}


// CATEGORY FILTER
if (adminProductCategoryFilter) {

    adminProductCategoryFilter.addEventListener(
        "change",
        filterAdminProducts
    );

}


// STATUS FILTER
if (adminProductStatusFilter) {

    adminProductStatusFilter.addEventListener(
        "change",
        filterAdminProducts
    );

}


// UPDATE PRODUCT STATISTICS
function updateAdminProductStatistics() {

    const total = adminProducts.length;

    const pending = adminProducts.filter(
        product => product.status === "Pending"
    ).length;

    const published = adminProducts.filter(
        product => product.status === "Published"
    ).length;

    const removed = adminProducts.filter(
        product => product.status === "Removed"
    ).length;


    if (adminTotalProducts) {
        adminTotalProducts.textContent = total;
    }

    if (adminPendingProducts) {
        adminPendingProducts.textContent = pending;
    }

    if (adminPublishedProducts) {
        adminPublishedProducts.textContent = published;
    }

    if (adminRemovedProducts) {
        adminRemovedProducts.textContent = removed;
    }

}


// INITIALISE PAGE
if (adminProductsTable) {

    displayAdminProducts(adminProducts);

    updateAdminProductStatistics();

}

/* =========================================
   ADMIN SERVICE MANAGEMENT
========================================= */

// Service management elements
const adminServiceSearch = document.getElementById("adminServiceSearch");

const adminServiceCategoryFilter = document.getElementById(
    "adminServiceCategoryFilter"
);

const adminServiceStatusFilter = document.getElementById(
    "adminServiceStatusFilter"
);

const adminServicesTable = document.getElementById("adminServicesTable");

const adminServicesEmptyState = document.getElementById(
    "adminServicesEmptyState"
);

const adminServiceResults = document.getElementById("adminServiceResults");


// Service statistics
const adminTotalServices = document.getElementById("adminTotalServices");

const adminPendingServices = document.getElementById(
    "adminPendingServices"
);

const adminPublishedServices = document.getElementById(
    "adminPublishedServices"
);

const adminRemovedServices = document.getElementById(
    "adminRemovedServices"
);


// Empty service collection.
// Real records will come from the backend later.
let adminServices = [];


// Display services
function displayAdminServices(services) {

    if (!adminServicesTable) return;

    adminServicesTable.innerHTML = "";

    if (services.length === 0) {

        if (adminServicesEmptyState) {
            adminServicesEmptyState.style.display = "block";
        }

        if (adminServiceResults) {
            adminServiceResults.textContent = "0";
        }

        return;
    }

    if (adminServicesEmptyState) {
        adminServicesEmptyState.style.display = "none";
    }

    services.forEach(service => {

        const row = document.createElement("tr");

        const statusClass = service.status.toLowerCase().replace(/\s+/g, "-");

        const serviceCell = document.createElement("td");
        serviceCell.textContent = service.name;
        serviceCell.className = "service-name";

        const providerCell = document.createElement("td");
        providerCell.textContent = service.provider;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = service.category;

        const locationCell = document.createElement("td");
        locationCell.textContent = service.location;

        const priceCell = document.createElement("td");
        priceCell.textContent = service.price;

        const dateCell = document.createElement("td");
        dateCell.textContent = service.date;

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");
        statusBadge.className = `service-status ${statusClass}`;
        statusBadge.textContent = service.status;

        statusCell.appendChild(statusBadge);

        const actionCell = document.createElement("td");
        actionCell.textContent = "—";

        row.appendChild(serviceCell);
        row.appendChild(providerCell);
        row.appendChild(categoryCell);
        row.appendChild(locationCell);
        row.appendChild(priceCell);
        row.appendChild(dateCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        adminServicesTable.appendChild(row);

    });

    if (adminServiceResults) {
        adminServiceResults.textContent = services.length;
    }

}


// Filter services
function filterAdminServices() {

    const searchTerm = adminServiceSearch
        ? adminServiceSearch.value.toLowerCase().trim()
        : "";

    const selectedCategory = adminServiceCategoryFilter
        ? adminServiceCategoryFilter.value
        : "all";

    const selectedStatus = adminServiceStatusFilter
        ? adminServiceStatusFilter.value
        : "all";


    const filteredServices = adminServices.filter(service => {

        const matchesSearch =
            service.name.toLowerCase().includes(searchTerm) ||
            service.provider.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            service.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "all" ||
            service.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;

    });

    displayAdminServices(filteredServices);

}


// Update service statistics
function updateAdminServiceStatistics() {

    if (adminTotalServices) {
        adminTotalServices.textContent = adminServices.length;
    }

    if (adminPendingServices) {
        adminPendingServices.textContent =
            adminServices.filter(service => service.status === "Pending").length;
    }

    if (adminPublishedServices) {
        adminPublishedServices.textContent =
            adminServices.filter(service => service.status === "Published").length;
    }

    if (adminRemovedServices) {
        adminRemovedServices.textContent =
            adminServices.filter(service => service.status === "Removed").length;
    }

}


// Search event
if (adminServiceSearch) {
    adminServiceSearch.addEventListener("input", filterAdminServices);
}


// Category filter event
if (adminServiceCategoryFilter) {
    adminServiceCategoryFilter.addEventListener(
        "change",
        filterAdminServices
    );
}


// Status filter event
if (adminServiceStatusFilter) {
    adminServiceStatusFilter.addEventListener(
        "change",
        filterAdminServices
    );
}


// Initial display
displayAdminServices(adminServices);

updateAdminServiceStatistics();


/* =========================================
   ADMIN ORDERS & TRANSACTIONS
========================================= */

{
    // HTML elements
    const orderSearch = document.getElementById("adminOrderSearch");

    const orderStatusFilter = document.getElementById(
        "adminOrderStatusFilter"
    );

    const paymentStatusFilter = document.getElementById(
        "adminPaymentStatusFilter"
    );

    const ordersTable = document.getElementById(
        "adminOrdersManagementTable"
    );

    const ordersEmptyState = document.getElementById(
        "adminOrdersEmptyState"
    );

    const orderResults = document.getElementById(
        "adminOrderResults"
    );

    const transactionsTable = document.getElementById(
        "adminTransactionsTable"
    );

    const transactionsEmptyState = document.getElementById(
        "adminTransactionsEmptyState"
    );


    // Statistics elements
    const totalOrdersElement = document.getElementById(
        "adminTotalOrders"
    );

    const pendingOrdersElement = document.getElementById(
        "adminPendingOrders"
    );

    const completedOrdersElement = document.getElementById(
        "adminCompletedOrders"
    );

    const totalTransactionsElement = document.getElementById(
        "adminTotalTransactions"
    );


    // Empty collections until backend integration
    let adminOrders = [];
    let adminTransactions = [];


    // Create table cell safely
    function createOrderCell(value) {
        const cell = document.createElement("td");
        cell.textContent = value ?? "—";
        return cell;
    }


    // Create status badge
    function createOrderBadge(status, className) {
        const badge = document.createElement("span");

        badge.className = `${className} ${status
            .toLowerCase()
            .replace(/\s+/g, "-")}`;

        badge.textContent = status;

        return badge;
    }


    // Display orders
    function displayAdminOrders(orders) {

        if (!ordersTable) return;

        ordersTable.innerHTML = "";

        if (orders.length === 0) {

            if (ordersEmptyState) {
                ordersEmptyState.style.display = "block";
            }

            if (orderResults) {
                orderResults.textContent = "0";
            }

            return;
        }

        if (ordersEmptyState) {
            ordersEmptyState.style.display = "none";
        }

        orders.forEach(order => {

            const row = document.createElement("tr");

            row.appendChild(createOrderCell(order.id));
            row.appendChild(createOrderCell(order.customer));
            row.appendChild(createOrderCell(order.business));
            row.appendChild(createOrderCell(order.date));

            const amountCell = createOrderCell(
                Number(order.amount).toLocaleString("en-US")
            );

            row.appendChild(amountCell);


            // Order status
            const orderStatusCell = document.createElement("td");

            orderStatusCell.appendChild(
                createOrderBadge(order.status, "order-status")
            );

            row.appendChild(orderStatusCell);


            // Payment status
            const paymentStatusCell = document.createElement("td");

            paymentStatusCell.appendChild(
                createOrderBadge(order.paymentStatus, "payment-status")
            );

            row.appendChild(paymentStatusCell);


            // Action placeholder
            row.appendChild(createOrderCell("—"));

            ordersTable.appendChild(row);

        });

        if (orderResults) {
            orderResults.textContent = orders.length;
        }

    }


    // Filter orders
    function filterAdminOrders() {

        const searchTerm = orderSearch
            ? orderSearch.value.toLowerCase().trim()
            : "";

        const selectedOrderStatus = orderStatusFilter
            ? orderStatusFilter.value
            : "all";

        const selectedPaymentStatus = paymentStatusFilter
            ? paymentStatusFilter.value
            : "all";


        const filteredOrders = adminOrders.filter(order => {

            const matchesSearch =
                String(order.id).toLowerCase().includes(searchTerm) ||
                String(order.customer).toLowerCase().includes(searchTerm) ||
                String(order.business).toLowerCase().includes(searchTerm);

            const matchesOrderStatus =
                selectedOrderStatus === "all" ||
                order.status === selectedOrderStatus;

            const matchesPaymentStatus =
                selectedPaymentStatus === "all" ||
                order.paymentStatus === selectedPaymentStatus;

            return (
                matchesSearch &&
                matchesOrderStatus &&
                matchesPaymentStatus
            );

        });

        displayAdminOrders(filteredOrders);

    }


    // Display transactions
    function displayAdminTransactions(transactions) {

        if (!transactionsTable) return;

        transactionsTable.innerHTML = "";

        if (transactions.length === 0) {

            if (transactionsEmptyState) {
                transactionsEmptyState.style.display = "block";
            }

            return;
        }

        if (transactionsEmptyState) {
            transactionsEmptyState.style.display = "none";
        }

        transactions.forEach(transaction => {

            const row = document.createElement("tr");

            row.appendChild(createOrderCell(transaction.id));
            row.appendChild(createOrderCell(transaction.orderId));
            row.appendChild(createOrderCell(transaction.customer));
            row.appendChild(createOrderCell(transaction.paymentMethod));

            row.appendChild(
                createOrderCell(
                    Number(transaction.amount).toLocaleString("en-US")
                )
            );

            row.appendChild(createOrderCell(transaction.date));


            const statusCell = document.createElement("td");

            statusCell.appendChild(
                createOrderBadge(
                    transaction.status,
                    "transaction-status"
                )
            );

            row.appendChild(statusCell);

            transactionsTable.appendChild(row);

        });

    }


    // Update statistics
    function updateAdminOrderStatistics() {

        if (totalOrdersElement) {
            totalOrdersElement.textContent = adminOrders.length;
        }

        if (pendingOrdersElement) {
            pendingOrdersElement.textContent =
                adminOrders.filter(order =>
                    order.status === "Pending"
                ).length;
        }

        if (completedOrdersElement) {
            completedOrdersElement.textContent =
                adminOrders.filter(order =>
                    order.status === "Completed"
                ).length;
        }

        if (totalTransactionsElement) {

            const transactionValue = adminTransactions
                .filter(transaction => transaction.status === "Successful")
                .reduce((total, transaction) => {
                    return total + Number(transaction.amount || 0);
                }, 0);

            totalTransactionsElement.textContent =
                transactionValue.toLocaleString("en-US");

        }

    }


    // Search orders
    if (orderSearch) {
        orderSearch.addEventListener("input", filterAdminOrders);
    }


    // Filter order status
    if (orderStatusFilter) {
        orderStatusFilter.addEventListener(
            "change",
            filterAdminOrders
        );
    }


    // Filter payment status
    if (paymentStatusFilter) {
        paymentStatusFilter.addEventListener(
            "change",
            filterAdminOrders
        );
    }


    // Initial display
    displayAdminOrders(adminOrders);

    displayAdminTransactions(adminTransactions);

    updateAdminOrderStatistics();

}

/* =========================================
   ADMIN REPORTS & COMPLAINTS
========================================= */

{
    // HTML elements
    const reportSearch = document.getElementById("adminReportSearch");

    const reportTypeFilter = document.getElementById(
        "adminReportTypeFilter"
    );

    const reportStatusFilter = document.getElementById(
        "adminReportStatusFilter"
    );

    const reportsTable = document.getElementById("adminReportsTable");

    const reportsEmptyState = document.getElementById(
        "adminReportsEmptyState"
    );

    const reportResults = document.getElementById("adminReportResults");


    // Statistics elements
    const totalReportsElement = document.getElementById(
        "adminTotalReports"
    );

    const pendingReportsElement = document.getElementById(
        "adminPendingReports"
    );

    const investigatingReportsElement = document.getElementById(
        "adminInvestigatingReports"
    );

    const resolvedReportsElement = document.getElementById(
        "adminResolvedReports"
    );


    // Empty collection until backend integration
    let adminReports = [];


    // Create table cell safely
    function createReportCell(value) {

        const cell = document.createElement("td");

        cell.textContent = value ?? "—";

        return cell;
    }


    // Create status and priority badges
    function createReportBadge(value, className) {

        const badge = document.createElement("span");

        const badgeClass = String(value)
            .toLowerCase()
            .replace(/\s+/g, "-");

        badge.className = `${className} ${badgeClass}`;

        badge.textContent = value;

        return badge;
    }


    // Display reports
    function displayAdminReports(reports) {

        if (!reportsTable) return;

        reportsTable.innerHTML = "";

        if (reports.length === 0) {

            if (reportsEmptyState) {
                reportsEmptyState.style.display = "block";
            }

            if (reportResults) {
                reportResults.textContent = "0";
            }

            return;
        }


        if (reportsEmptyState) {
            reportsEmptyState.style.display = "none";
        }


        reports.forEach(report => {

            const row = document.createElement("tr");


            // Reference
            const referenceCell = createReportCell(report.reference);

            referenceCell.className = "report-reference";


            // Reporter
            const reporterCell = createReportCell(report.reporter);


            // Report type
            const typeCell = createReportCell(report.type);


            // Subject
            const subjectCell = createReportCell(report.subject);


            // Date
            const dateCell = createReportCell(report.date);


            // Priority
            const priorityCell = document.createElement("td");

            priorityCell.appendChild(
                createReportBadge(report.priority, "report-priority")
            );


            // Status
            const statusCell = document.createElement("td");

            statusCell.appendChild(
                createReportBadge(report.status, "report-status")
            );


            // Action placeholder
            const actionCell = createReportCell("—");


            row.appendChild(referenceCell);
            row.appendChild(reporterCell);
            row.appendChild(typeCell);
            row.appendChild(subjectCell);
            row.appendChild(dateCell);
            row.appendChild(priorityCell);
            row.appendChild(statusCell);
            row.appendChild(actionCell);


            reportsTable.appendChild(row);

        });


        if (reportResults) {
            reportResults.textContent = reports.length;
        }

    }


    // Search and filter reports
    function filterAdminReports() {

        const searchTerm = reportSearch
            ? reportSearch.value.toLowerCase().trim()
            : "";

        const selectedType = reportTypeFilter
            ? reportTypeFilter.value
            : "all";

        const selectedStatus = reportStatusFilter
            ? reportStatusFilter.value
            : "all";


        const filteredReports = adminReports.filter(report => {

            const matchesSearch =
                String(report.reference).toLowerCase().includes(searchTerm) ||
                String(report.reporter).toLowerCase().includes(searchTerm) ||
                String(report.subject).toLowerCase().includes(searchTerm);

            const matchesType =
                selectedType === "all" ||
                report.type === selectedType;

            const matchesStatus =
                selectedStatus === "all" ||
                report.status === selectedStatus;


            return matchesSearch && matchesType && matchesStatus;

        });


        displayAdminReports(filteredReports);

    }


    // Update report statistics
    function updateAdminReportStatistics() {

        if (totalReportsElement) {
            totalReportsElement.textContent = adminReports.length;
        }


        if (pendingReportsElement) {

            pendingReportsElement.textContent =
                adminReports.filter(report =>
                    report.status === "Pending"
                ).length;

        }


        if (investigatingReportsElement) {

            investigatingReportsElement.textContent =
                adminReports.filter(report =>
                    report.status === "Investigating"
                ).length;

        }


        if (resolvedReportsElement) {

            resolvedReportsElement.textContent =
                adminReports.filter(report =>
                    report.status === "Resolved"
                ).length;

        }

    }


    // Search listener
    if (reportSearch) {

        reportSearch.addEventListener(
            "input",
            filterAdminReports
        );

    }


    // Report type filter
    if (reportTypeFilter) {

        reportTypeFilter.addEventListener(
            "change",
            filterAdminReports
        );

    }


    // Report status filter
    if (reportStatusFilter) {

        reportStatusFilter.addEventListener(
            "change",
            filterAdminReports
        );

    }


    // Initial display
    displayAdminReports(adminReports);

    updateAdminReportStatistics();

}

/* =========================================
   ADMIN PLATFORM ANALYTICS
========================================= */

{
    const analyticsElements = {
        totalUsers: document.getElementById("analyticsTotalUsers"),
        totalBusinesses: document.getElementById("analyticsTotalBusinesses"),
        totalProducts: document.getElementById("analyticsTotalProducts"),
        totalServices: document.getElementById("analyticsTotalServices"),
        totalOrders: document.getElementById("analyticsTotalOrders"),
        totalSales: document.getElementById("analyticsTotalSales"),

        approvalRate: document.getElementById("businessApprovalRate"),
        completionRate: document.getElementById("orderCompletionRate"),
        publishedListings: document.getElementById("publishedListings"),
        activeSuppliers: document.getElementById("activeSuppliers")
    };


    // Default values before connecting the database
    const analyticsData = {
        totalUsers: 0,
        totalBusinesses: 0,
        totalProducts: 0,
        totalServices: 0,
        totalOrders: 0,
        totalSales: 0,

        approvedApplications: 0,
        totalApplications: 0,

        completedOrders: 0,

        publishedProducts: 0,
        publishedServices: 0,

        totalSuppliers: 0
    };


    // Calculate business approval rate
    function calculateApprovalRate() {
        if (analyticsData.totalApplications === 0) {
            return 0;
        }

        return (
            analyticsData.approvedApplications /
            analyticsData.totalApplications
        ) * 100;
    }


    // Calculate order completion rate
    function calculateCompletionRate() {
        if (analyticsData.totalOrders === 0) {
            return 0;
        }

        return (
            analyticsData.completedOrders /
            analyticsData.totalOrders
        ) * 100;
    }


    // Format currency
    function formatCurrency(amount) {
        return "MWK " + Number(amount).toLocaleString("en-US");
    }


    // Update analytics dashboard
    function updateAnalyticsDashboard() {

        if (analyticsElements.totalUsers) {
            analyticsElements.totalUsers.textContent =
                analyticsData.totalUsers.toLocaleString();
        }

        if (analyticsElements.totalBusinesses) {
            analyticsElements.totalBusinesses.textContent =
                analyticsData.totalBusinesses.toLocaleString();
        }

        if (analyticsElements.totalProducts) {
            analyticsElements.totalProducts.textContent =
                analyticsData.totalProducts.toLocaleString();
        }

        if (analyticsElements.totalServices) {
            analyticsElements.totalServices.textContent =
                analyticsData.totalServices.toLocaleString();
        }

        if (analyticsElements.totalOrders) {
            analyticsElements.totalOrders.textContent =
                analyticsData.totalOrders.toLocaleString();
        }

        if (analyticsElements.totalSales) {
            analyticsElements.totalSales.textContent =
                formatCurrency(analyticsData.totalSales);
        }

        if (analyticsElements.approvalRate) {
            analyticsElements.approvalRate.textContent =
                calculateApprovalRate().toFixed(1) + "%";
        }

        if (analyticsElements.completionRate) {
            analyticsElements.completionRate.textContent =
                calculateCompletionRate().toFixed(1) + "%";
        }

        if (analyticsElements.publishedListings) {
            analyticsElements.publishedListings.textContent =
                (
                    analyticsData.publishedProducts +
                    analyticsData.publishedServices
                ).toLocaleString();
        }

        if (analyticsElements.activeSuppliers) {
            analyticsElements.activeSuppliers.textContent =
                analyticsData.totalSuppliers.toLocaleString();
        }
    }


    // Initialise analytics
    updateAnalyticsDashboard();
}

/* =========================================
   ADMIN PLATFORM SETTINGS
========================================= */

{
    const settingsStorageKey = "bizlinkAdminSettings";

    // All settings forms
    const settingsForms = [
        "generalSettingsForm",
        "registrationSettingsForm",
        "marketplaceSettingsForm",
        "communicationSettingsForm",
        "securitySettingsForm",
        "maintenanceSettingsForm"
    ];

    // Load saved settings
    function loadPlatformSettings() {
        let savedSettings = {};

        try {
            savedSettings = JSON.parse(
                localStorage.getItem(settingsStorageKey)
            ) || {};
        } catch (error) {
            console.error("Unable to load platform settings:", error);
        }

        Object.entries(savedSettings).forEach(([id, value]) => {
            const element = document.getElementById(id);

            if (!element) return;

            if (element.type === "checkbox") {
                element.checked = Boolean(value);
            } else {
                element.value = value;
            }
        });
    }


    // Get all settings from a form
    function collectFormSettings(form) {
        const settings = {};

        const fields = form.querySelectorAll(
            "input, select, textarea"
        );

        fields.forEach(field => {
            if (!field.id) return;

            if (field.type === "checkbox") {
                settings[field.id] = field.checked;
            } else {
                settings[field.id] = field.value;
            }
        });

        return settings;
    }


    // Save settings to browser storage
    function savePlatformSettings(form) {
        let savedSettings = {};

        try {
            savedSettings = JSON.parse(
                localStorage.getItem(settingsStorageKey)
            ) || {};
        } catch (error) {
            savedSettings = {};
        }

        const newSettings = collectFormSettings(form);

        const updatedSettings = {
            ...savedSettings,
            ...newSettings
        };

        try {
            localStorage.setItem(
                settingsStorageKey,
                JSON.stringify(updatedSettings)
            );

            return true;

        } catch (error) {
            console.error("Unable to save settings:", error);
            return false;
        }
    }


    // Display feedback messages
    function showSettingsMessage(messageElement, message, type) {
        if (!messageElement) return;

        messageElement.textContent = message;
        messageElement.className = "settings-feedback " + type;

        setTimeout(() => {
            messageElement.textContent = "";
            messageElement.className = "settings-feedback";
        }, 4000);
    }


    // Handle settings form submissions
    settingsForms.forEach(formId => {
        const form = document.getElementById(formId);

        if (!form) return;

        form.addEventListener("submit", function(event) {
            event.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const messageElement = form.querySelector(
                ".settings-feedback"
            );

            const saved = savePlatformSettings(form);

            if (saved) {
                showSettingsMessage(
                    messageElement,
                    "Settings saved successfully in this browser.",
                    "success"
                );
            } else {
                showSettingsMessage(
                    messageElement,
                    "Unable to save settings. Please try again.",
                    "error"
                );
            }
        });
    });


    // Settings navigation
    const settingsNavigationLinks = document.querySelectorAll(
        ".settings-nav-link"
    );

    settingsNavigationLinks.forEach(link => {
        link.addEventListener("click", function() {

            settingsNavigationLinks.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });
    });


    // Load settings when the page opens
    loadPlatformSettings();
}
});