
/* =====================================================
   THE LINK UP GROUP
   MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   1. APPLICATION STATE
===================================================== */

let selectedLanguage = "sw";
let currentPage = "languagePage";
let currentTab = "homeTab";

const pages = [
    "languagePage",
    "welcomePage",
    "loginPage",
    "registrationPage",
    "appPage"
];

const tabIds = [
    "homeTab",
    "transactionsTab",
    "eventsTab",
    "attendanceTab",
    "membersTab"
];


/* =====================================================
   2. LANGUAGE TRANSLATIONS
===================================================== */

const translations = {

    sw: {
        chooseLanguage: "Chagua Lugha Yako",
        welcomeDescription: "Karibu THE LINK UP GROUP, jumuiya ya umoja, ushirikiano na maendeleo ya pamoja.",
        visionTitle: "Dira Yetu",
        visionText: "Kujenga jumuiya yenye umoja, uwezo wa kifedha na mafanikio ya pamoja.",
        missionTitle: "Dhamira Yetu",
        missionText: "Kukuza umoja, ushirikiano, nidhamu ya kifedha na kusaidiana miongoni mwa wanachama.",
        back: "Rudi Nyuma",
        getStarted: "Anza Sasa",
        loginTitle: "Karibu Tena",
        loginSubtitle: "Ingia kwenye akaunti yako",
        memberId: "Namba ya Mwanachama",
        password: "Nenosiri",
        rememberMe: "Nikumbuke",
        forgotPassword: "Umesahau Nenosiri?",
        login: "Ingia",
        noAccount: "Huna akaunti?",
        registerHere: "Jisajili Hapa",
        registrationTitle: "Fungua Akaunti",
        registrationSubtitle: "Jaza taarifa zako kuomba uanachama",
        fullName: "Jina Kamili",
        phoneNumber: "Namba ya Simu",
        gender: "Jinsia",
        selectGender: "Chagua Jinsia",
        male: "Mwanaume",
        female: "Mwanamke",
        confirmPassword: "Thibitisha Nenosiri",
        acceptTerms: "Nimeisoma na kukubali Katiba, Sera na Masharti ya kikundi.",
        readConstitution: "Soma Katiba",
        createAccount: "Tengeneza Akaunti",
        alreadyAccount: "Tayari una akaunti?",
        myShares: "Hisa Zangu",
        myProfile: "Wasifu Wangu",
        constitution: "Katiba",
        settings: "Mipangilio",
        logout: "Ondoka",
        dashboard: "Dashibodi",
        financialOverview: "Muhtasari wa fedha za kikundi",
        groupBalance: "Salio la Kikundi",
        totalGroupFunds: "Jumla ya fedha za kikundi",
        communityBalance: "Salio la Jamii",
        sharesBalance: "Salio la Hisa",
        otherBalance: "Mengineyo",
        totalMembers: "Jumla ya Wanachama",
        shareMembers: "Wanachama Wenye Hisa",
        monthlySummary: "Muhtasari wa Mwezi",
        paidMembers: "Wanachama Waliolipa",
        monthlyFees: "Ada za Mwezi",
        debtRepayments: "Marejesho ya Madeni",
        monthlyIncome: "Mapato",
        monthlyExpenses: "Matumizi",
        membersWithDebts: "Wanachama Wenye Madeni",
        totalOutstandingDebt: "Jumla ya Madeni Yasiyolipwa",
        transactions: "Miamala",
        transactionsSubtitle: "Rekodi za fedha za kikundi",
        addTransaction: "Ongeza Muamala",
        events: "Matukio",
        eventsSubtitle: "Matukio yajayo na yaliyopita",
        addEvent: "Ongeza Tukio",
        upcomingEvents: "Matukio Yajayo",
        pastEvents: "Matukio Yaliyopita",
        attendance: "Mahudhurio",
        attendanceSubtitle: "Daftari la mahudhurio ya wanachama",
        recordAttendance: "Rekodi Mahudhurio",
        present: "Amehudhuria",
        absent: "Hajahudhuria",
        excused: "Ruhusa",
        members: "Wanachama",
        membersSubtitle: "Orodha ya wanachama wa kikundi",
        addMember: "Ongeza Mwanachama",
        backToMembers: "Rudi kwa Wanachama"
    },

    en: {
        chooseLanguage: "Choose Your Language",
        welcomeDescription: "Welcome to THE LINK UP GROUP, a community built on unity, cooperation and shared development.",
        visionTitle: "Our Vision",
        visionText: "To build a united, financially empowered and prosperous community.",
        missionTitle: "Our Mission",
        missionText: "To promote unity, cooperation, financial discipline and mutual support among members.",
        back: "Back",
        getStarted: "Get Started",
        loginTitle: "Welcome Back",
        loginSubtitle: "Sign in to your account",
        memberId: "Member ID",
        password: "Password",
        rememberMe: "Remember Me",
        forgotPassword: "Forgot Password?",
        login: "Login",
        noAccount: "Don't have an account?",
        registerHere: "Register Here",
        registrationTitle: "Create Account",
        registrationSubtitle: "Enter your details to apply for membership",
        fullName: "Full Name",
        phoneNumber: "Phone Number",
        gender: "Gender",
        selectGender: "Select Gender",
        male: "Male",
        female: "Female",
        confirmPassword: "Confirm Password",
        acceptTerms: "I have read and accepted the group Constitution, Policies and Terms.",
        readConstitution: "Read Constitution",
        createAccount: "Create Account",
        alreadyAccount: "Already have an account?",
        myShares: "My Shares",
        myProfile: "My Profile",
        constitution: "Constitution",
        settings: "Settings",
        logout: "Logout",
        dashboard: "Dashboard",
        financialOverview: "Group financial overview",
        groupBalance: "Group Balance",
        totalGroupFunds: "Total group funds",
        communityBalance: "Community Balance",
        sharesBalance: "Shares Balance",
        otherBalance: "Other Funds",
        totalMembers: "Total Members",
        shareMembers: "Members with Shares",
        monthlySummary: "Monthly Summary",
        paidMembers: "Members Paid",
        monthlyFees: "Monthly Fees",
        debtRepayments: "Debt Repayments",
        monthlyIncome: "Income",
        monthlyExpenses: "Expenses",
        membersWithDebts: "Members with Debts",
        totalOutstandingDebt: "Total Outstanding Debt",
        transactions: "Transactions",
        transactionsSubtitle: "Group financial records",
        addTransaction: "Add Transaction",
        events: "Events",
        eventsSubtitle: "Upcoming and past events",
        addEvent: "Add Event",
        upcomingEvents: "Upcoming Events",
        pastEvents: "Past Events",
        attendance: "Attendance",
        attendanceSubtitle: "Members meeting register",
        recordAttendance: "Record Attendance",
        present: "Present",
        absent: "Absent",
        excused: "Excused",
        members: "Members",
        membersSubtitle: "Group members directory",
        addMember: "Add Member",
        backToMembers: "Back to Members"
    }
};


/* =====================================================
   3. LANGUAGE ENGINE
===================================================== */

function changeLanguage(language) {

    if (!translations[language]) return;

    selectedLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }

    });

    const loginId = document.getElementById("loginMemberId");
    const loginPassword = document.getElementById("loginPassword");
    const registerName = document.getElementById("registerFullName");
    const registerPhone = document.getElementById("registerPhone");
    const registerPassword = document.getElementById("registerPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const memberSearch = document.getElementById("memberSearch");

    if (language === "sw") {

        loginId.placeholder = "LUG-202601-M056";
        loginPassword.placeholder = "Ingiza nenosiri";
        registerName.placeholder = "Jina lako kamili";
        registerPhone.placeholder = "+255...";
        registerPassword.placeholder = "Tengeneza nenosiri";
        confirmPassword.placeholder = "Thibitisha nenosiri";
        memberSearch.placeholder = "Tafuta jina, Member ID au namba ya simu...";

    } else {

        loginId.placeholder = "LUG-202601-M056";
        loginPassword.placeholder = "Enter password";
        registerName.placeholder = "Your full name";
        registerPhone.placeholder = "+255...";
        registerPassword.placeholder = "Create password";
        confirmPassword.placeholder = "Confirm password";
        memberSearch.placeholder = "Search name, Member ID or phone number...";

    }

    localStorage.setItem("lug_language", language);
}


/* =====================================================
   4. PAGE NAVIGATION
===================================================== */

function showPage(pageId) {

    if (!pages.includes(pageId)) return;

    pages.forEach(id => {

        const page = document.getElementById(id);

        if (page) {
            page.classList.remove("active");
        }

    });

    const targetPage = document.getElementById(pageId);

    targetPage.classList.add("active");

    currentPage = pageId;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================================
   5. LANGUAGE BUTTONS
===================================================== */

document.querySelectorAll(".language-btn").forEach(button => {

    button.addEventListener("click", () => {

        const language = button.dataset.language;

        changeLanguage(language);

        showPage("welcomePage");

    });

});


/* =====================================================
   6. WELCOME NAVIGATION
===================================================== */

document.getElementById("welcomeBackBtn").addEventListener("click", () => {
    showPage("languagePage");
});

document.getElementById("getStartedBtn").addEventListener("click", () => {
    showPage("loginPage");
});

document.getElementById("loginBackBtn").addEventListener("click", () => {
    showPage("welcomePage");
});


/* =====================================================
   7. REGISTRATION NAVIGATION
===================================================== */

document.getElementById("openRegistrationBtn").addEventListener("click", () => {
    showPage("registrationPage");
});

document.getElementById("registrationBackBtn").addEventListener("click", () => {
    showPage("loginPage");
});

document.getElementById("registrationLoginBtn").addEventListener("click", () => {
    showPage("loginPage");
});


/* =====================================================
   8. PASSWORD VISIBILITY
===================================================== */

function setupPasswordToggle(buttonId, inputId) {

    const button = document.getElementById(buttonId);
    const input = document.getElementById(inputId);

    button.addEventListener("click", () => {

        const isPassword = input.type === "password";

        input.type = isPassword ? "text" : "password";

        button.innerHTML = isPassword
            ? '<i class="fa-solid fa-eye-slash"></i>'
            : '<i class="fa-solid fa-eye"></i>';

    });

}

setupPasswordToggle("toggleLoginPassword", "loginPassword");
setupPasswordToggle("toggleRegisterPassword", "registerPassword");


/* =====================================================
   9. NOTIFICATION SYSTEM
===================================================== */

function showNotification(message, type = "info") {

    const area = document.getElementById("notificationArea");

    const notification = document.createElement("div");

    notification.className = "notification";

    notification.textContent = message;

    if (type === "success") {
        notification.style.borderLeft = "4px solid #42c98a";
    }

    if (type === "error") {
        notification.style.borderLeft = "4px solid #ff6969";
    }

    if (type === "warning") {
        notification.style.borderLeft = "4px solid #ffca69";
    }

    area.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 4000);

}


/* =====================================================
   10. LOGIN FORM
===================================================== */


document.getElementById("loginForm").addEventListener("submit", event => {

    event.preventDefault();

    const memberId = document.getElementById("loginMemberId").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!memberId || !password.trim()) {

        showNotification(
            selectedLanguage === "sw"
                ? "Tafadhali jaza taarifa zote."
                : "Please fill in all required fields.",
            "warning"
        );

        return;
    }

    // TEMPORARY LOGIN - FIREBASE NOT CONNECTED

    showPage("appPage");

    openTab("homeTab");

});



/* =====================================================
   11. REGISTRATION FORM
===================================================== */

document.getElementById("registrationForm").addEventListener("submit", event => {

    event.preventDefault();

    const fullName = document.getElementById("registerFullName").value.trim();

    const phone = document.getElementById("registerPhone").value.trim();

    const gender = document.getElementById("registerGender").value;

    const password = document.getElementById("registerPassword").value;

    const confirm = document.getElementById("confirmPassword").value;

    const accepted = document.getElementById("acceptConstitution").checked;

    if (!fullName || !phone || !gender || !password || !confirm) {

        showNotification(
            selectedLanguage === "sw"
                ? "Tafadhali jaza sehemu zote."
                : "Please complete all fields.",
            "warning"
        );

        return;
    }

    const nameParts = fullName.trim().split(/\s+/);

if (nameParts.length < 2) {
    showNotification(
        selectedLanguage === "sw"
            ? "Tafadhali weka majina yako kamili."
            : "Please enter your full name.",
        "warning"
    );

    return;
}

   const normalizedPhone = phone.replace(/[\s-]/g, "");

   const validPhone = /^(?:0|\+255|255)[67]\d{8}$/.test(normalizedPhone);

    if (!validPhone) {
        showNotification(
        selectedLanguage === "sw"
            ? "Tafadhali weka namba sahihi ya simu ya Tanzania."
            : "Please enter a valid Tanzanian phone number.",
        "warning"
      );

     return;
}

    if (password.length < 8) {

        showNotification(
            selectedLanguage === "sw"
                ? "Nenosiri lazima liwe na angalau herufi 8."
                : "Password must contain at least 8 characters.",
            "warning"
        );

        return;
    }

    if (password !== confirm) {

        showNotification(
            selectedLanguage === "sw"
                ? "Nenosiri halifanani."
                : "Passwords do not match.",
            "error"
        );

        return;
    }

    if (!accepted) {

        showNotification(
            selectedLanguage === "sw"
                ? "Lazima ukubali Katiba na Masharti."
                : "You must accept the Constitution and Terms.",
            "warning"
        );

        return;
    }

    /*
       Registration requests will be saved to Firebase
       after Firebase integration.

       No account is created at this stage.
    */

    showNotification(
    selectedLanguage === "sw"
        ? "Maombi yako ya uanachama yamepokelewa. Tafadhali subiri viongozi wayapitie na kuyaidhinisha. Utapewa Member ID baada ya kuidhinishwa."
        : "Your membership application has been received. Please wait for the leaders to review and approve it. You will receive a Member ID after approval.",
    "success"
);

});


/* =====================================================
   12. FORGOT PASSWORD
===================================================== */


document.getElementById("forgotPasswordBtn").addEventListener("click", () => {

    const memberId = document.getElementById("loginMemberId").value.trim();

    if (!memberId) {
        showNotification(
            selectedLanguage === "sw"
                ? "Tafadhali ingiza Member ID yako kwanza."
                : "Please enter your Member ID first.",
            "warning"
        );
        document.getElementById("loginMemberId").focus();
        return;
    }

    showNotification(
        selectedLanguage === "sw"
            ? "Member ID imepokelewa. Huduma ya kurejesha nenosiri itakamilishwa wakati wa kuunganisha Firebase."
            : "Member ID received. Password recovery will be completed during Firebase integration.",
        "info"
    );

});



/* =====================================================
   13. BOTTOM NAVIGATION
===================================================== */

document.querySelectorAll(".nav-item").forEach(button => {

    button.addEventListener("click", () => {

        const tabId = button.dataset.tab;

        openTab(tabId);

    });

});


function openTab(tabId) {

    if (!tabIds.includes(tabId)) return;

    tabIds.forEach(id => {

        document.getElementById(id).classList.remove("active");

    });

    document.getElementById(tabId).classList.add("active");

    document.querySelectorAll(".nav-item").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.tab === tabId
        );

    });

    currentTab = tabId;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================================
   14. PROFILE MENU
===================================================== */

const profileMenu = document.getElementById("profileMenu");

document.getElementById("profileMenuBtn").addEventListener("click", () => {

    profileMenu.classList.toggle("hidden");

});


document.addEventListener("click", event => {

    const profileButton = document.getElementById("profileMenuBtn");

    if (
        !profileMenu.contains(event.target) &&
        !profileButton.contains(event.target)
    ) {

        profileMenu.classList.add("hidden");

    }

});


/* =====================================================
   15. LOGOUT
===================================================== */

document.getElementById("logoutBtn").addEventListener("click", () => {

    const message = selectedLanguage === "sw"
        ? "Una uhakika unataka kutoka kwenye akaunti yako?"
        : "Are you sure you want to log out?";

    if (confirm(message)) {

        /*
           Firebase signOut will be connected
           in the authentication development step.
        */

        profileMenu.classList.add("hidden");

        showPage("loginPage");

        document.getElementById("loginForm").reset();

        showNotification(
            selectedLanguage === "sw"
                ? "Umetoka kwenye ukurasa wa app. Logout salama itaunganishwa na Firebase."
                : "You have left the app screen. Secure logout will be connected to Firebase.",
            "info"
        );

    }

});


/* =====================================================
   16. CONSTITUTION VIEW
===================================================== */

function openConstitution() {

    tabIds.forEach(id => {
        document.getElementById(id).classList.remove("active");
    });

    document.getElementById("constitutionView").classList.remove("hidden");

    document.querySelector(".bottom-navigation").style.display = "none";

    profileMenu.classList.add("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function closeConstitution() {

    document.getElementById("constitutionView").classList.add("hidden");

    document.querySelector(".bottom-navigation").style.display = "flex";

    openTab(currentTab);

}


document.getElementById("viewConstitutionBtn").addEventListener("click", () => {

    showNotification(
        selectedLanguage === "sw"
            ? "Maudhui ya Katiba yataongezwa kwenye hatua ya usimamizi wa Katiba."
            : "Constitution content will be added in the Constitution management step.",
        "info"
    );

});


document.getElementById("openConstitutionBtn").addEventListener("click", () => {

    openConstitution();

});


document.getElementById("closeConstitutionBtn").addEventListener("click", () => {

    closeConstitution();

});


/* =====================================================
   17. MEMBER SEARCH
===================================================== */

const memberSearch = document.getElementById("memberSearch");

const memberStatusFilter = document.getElementById("memberStatusFilter");

function filterMembers() {

    const searchValue = memberSearch.value.toLowerCase().trim();

    const selectedStatus = memberStatusFilter.value.toLowerCase();

    const memberCards = document.querySelectorAll(".member-card");

    memberCards.forEach(card => {

        const name = (card.dataset.name || card.textContent).toLowerCase();

        const memberId = (card.dataset.memberId || "").toLowerCase();

        const phone = (card.dataset.phone || "").toLowerCase();

        const status = (card.dataset.status || "").toLowerCase();

        const matchesSearch =
            name.includes(searchValue) ||
            memberId.includes(searchValue) ||
            phone.includes(searchValue);

        const matchesStatus =
            selectedStatus === "all" ||
            status === selectedStatus;

        card.style.display =
            matchesSearch && matchesStatus ? "flex" : "none";

    });

}


memberSearch.addEventListener("input", filterMembers);

memberStatusFilter.addEventListener("change", filterMembers);


document.getElementById("clearMemberSearch").addEventListener("click", () => {

    memberSearch.value = "";

    memberStatusFilter.value = "all";

    filterMembers();

    memberSearch.focus();

});


/* =====================================================
   18. MEMBER PROFILE VIEW
===================================================== */

document.getElementById("closeMemberProfile").addEventListener("click", () => {

    document.getElementById("memberProfileView").classList.add("hidden");

    document.getElementById("membersTab").classList.add("active");

    document.querySelector(".bottom-navigation").style.display = "flex";

});


document.getElementById("openMyProfileBtn").addEventListener("click", () => {

    profileMenu.classList.add("hidden");

    showNotification(
        selectedLanguage === "sw"
            ? "Taarifa za wasifu zitaunganishwa na Firebase."
            : "Profile information will be connected to Firebase.",
        "info"
    );

});


document.getElementById("openSettingsBtn").addEventListener("click", () => {

    profileMenu.classList.add("hidden");

    showNotification(
        selectedLanguage === "sw"
            ? "Mipangilio itaongezwa katika hatua inayofuata."
            : "Settings will be added in a later step.",
        "info"
    );

});


/* =====================================================
   19. MONTHLY SUMMARY DATE
===================================================== */

const summaryMonth = document.getElementById("summaryMonth");

const currentDate = new Date();

summaryMonth.value =
    `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`;


/* =====================================================
   20. DASHBOARD DATE
===================================================== */

function updateDashboardDate() {

    const dateElement = document.getElementById("dashboardDate");

    dateElement.textContent = new Date().toLocaleDateString(
        selectedLanguage === "sw" ? "sw-TZ" : "en-US",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}


/* =====================================================
   21. BUTTON SHATTER ANIMATION
===================================================== */

const particleStyle = document.createElement("style");

particleStyle.textContent = `
    .shatter-particle {
        position: absolute;
        width: 7px;
        height: 7px;
        background: #f0d49b;
        border-radius: 2px;
        pointer-events: none;
        z-index: 999;
        animation: shatterFly 650ms ease-out forwards;
    }

    @keyframes shatterFly {
        0% {
            opacity: 1;
            transform: translate(0, 0) rotate(0deg) scale(1);
        }

        100% {
            opacity: 0;
            transform:
                translate(var(--particle-x), var(--particle-y))
                rotate(240deg)
                scale(0);
        }
    }
`;

document.head.appendChild(particleStyle);


document.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    if (button.classList.contains("password-toggle")) return;

    if (button.id === "clearMemberSearch") return;

    if (button.classList.contains("modal-close")) return;

    const rect = button.getBoundingClientRect();

    for (let i = 0; i < 8; i++) {

        const particle = document.createElement("span");

        particle.className = "shatter-particle";

        particle.style.left = `${rect.width / 2}px`;
        particle.style.top = `${rect.height / 2}px`;

        particle.style.setProperty(
            "--particle-x",
            `${(Math.random() - 0.5) * 100}px`
        );

        particle.style.setProperty(
            "--particle-y",
            `${(Math.random() - 0.5) * 100}px`
        );

        button.style.position = "relative";

        button.appendChild(particle);

        setTimeout(() => particle.remove(), 700);

    }

});


/* =====================================================
   22. MODAL CLOSE
===================================================== */

document.getElementById("closeModalBtn").addEventListener("click", () => {

    document.getElementById("appModal").classList.add("hidden");

});


/* =====================================================
   23. INITIALIZE APPLICATION
===================================================== */

function initializeApp() {

    const savedLanguage = localStorage.getItem("lug_language");

    if (savedLanguage && translations[savedLanguage]) {

        changeLanguage(savedLanguage);

    } else {

        changeLanguage("sw");

    }

    updateDashboardDate();

    showPage("languagePage");

    console.log("THE LINK UP GROUP application initialized.");

}


initializeApp();


/* =====================================================
   END OF MAIN JAVASCRIPT
===================================================== */
