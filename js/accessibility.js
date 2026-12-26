
// =====================================
// WASEL - Accessibility Assistant
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // Create accessibility button
    const accessButton = document.createElement("button");
    accessButton.id = "waselAccessButton";
    accessButton.innerHTML = "♿";
    accessButton.setAttribute("aria-label", "افتح مساعد واصل");
    
    Object.assign(accessButton.style, {
        position: "fixed",
        bottom: "22px",
        left: "22px",
        width: "58px",
        height: "58px",
        borderRadius: "50%",
        border: "none",
        background: "#6554d9",
        color: "white",
        fontSize: "28px",
        cursor: "pointer",
        zIndex: "99999",
        boxShadow: "0 5px 20px #0003"
    });

    document.body.appendChild(accessButton);

    // Create assistant panel
    const panel = document.createElement("div");
    panel.id = "waselAccessPanel";

    Object.assign(panel.style, {
        display: "none",
        position: "fixed",
        bottom: "92px",
        left: "22px",
        width: "280px",
        maxWidth: "calc(100vw - 44px)",
        padding: "18px",
        background: "white",
        color: "#252044",
        borderRadius: "18px",
        boxShadow: "0 8px 35px #0003",
        zIndex: "99999",
        direction: "rtl",
        fontFamily: "Arial, sans-serif"
    });

    panel.innerHTML = `
        <h3 style="margin-top:0;color:#6554d9">
            💜 مساعد واصل
        </h3>

        <p style="font-size:14px">
            كيف يمكنني مساعدتك؟
        </p>

        <button id="waselRead"
            style="width:100%;padding:11px;margin:5px 0">
            🔊 اقرأ الصفحة بصوت
        </button>

        <button id="waselStop"
            style="width:100%;padding:11px;margin:5px 0">
            ⏹ إيقاف القراءة
        </button>

        <button id="waselBigger"
            style="width:100%;padding:11px;margin:5px 0">
            A+ تكبير الخط
        </button>

        <button id="waselSmaller"
            style="width:100%;padding:11px;margin:5px 0">
            A- تصغير الخط
        </button>

        <button id="waselContrast"
            style="width:100%;padding:11px;margin:5px 0">
            ◐ تباين عالٍ
        </button>

        <button id="waselVoice"
            style="width:100%;padding:11px;margin:5px 0">
            🎤 تحدث معي
        </button>

        <p id="waselMessage"
            style="font-size:13px;line-height:1.7"
            aria-live="polite">
        </p>
    `;

    document.body.appendChild(panel);

    // Toggle assistant
    accessButton.addEventListener("click", function () {
        panel.style.display =
            panel.style.display === "none" ? "block" : "none";
    });

    // Read page content
    document.getElementById("waselRead").addEventListener("click", function () {
        speechSynthesis.cancel();

        const content = document.querySelector("main") || document.body;
        const text = content.innerText;

        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = document.documentElement.lang === "en" ? "en-US" : "ar-SA";
        speech.rate = 0.9;

        speechSynthesis.speak(speech);
        document.getElementById("waselMessage").textContent =
            "جاري قراءة محتوى الصفحة...";
    });

    // Stop reading
    document.getElementById("waselStop").addEventListener("click", function () {
        speechSynthesis.cancel();
        document.getElementById("waselMessage").textContent =
            "تم إيقاف القراءة.";
    });

    // Increase text size
    let fontSize = 100;

    document.getElementById("waselBigger").addEventListener("click", function () {
        fontSize = Math.min(fontSize + 10, 160);
        document.body.style.fontSize = fontSize + "%";
    });

    // Decrease text size
    document.getElementById("waselSmaller").addEventListener("click", function () {
        fontSize = Math.max(fontSize - 10, 80);
        document.body.style.fontSize = fontSize + "%";
    });

    // High contrast mode
    let contrastEnabled = false;

    document.getElementById("waselContrast").addEventListener("click", function () {
        contrastEnabled = !contrastEnabled;

        document.body.style.filter =
            contrastEnabled ? "contrast(1.6)" : "none";

        document.getElementById("waselMessage").textContent =
            contrastEnabled ? "تم تفعيل التباين العالي." : "تم إيقاف التباين العالي.";
    });

    // Voice recognition
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    document.getElementById("waselVoice").addEventListener("click", function () {

        if (!SpeechRecognition) {
            document.getElementById("waselMessage").textContent =
                "التعرف على الصوت غير مدعوم في هذا المتصفح. جربي Chrome.";
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "ar-JO";
        recognition.interimResults = false;

        document.getElementById("waselMessage").textContent =
            "أنا أستمع إليك الآن... تحدث.";

        recognition.onresult = function (event) {
            const spokenText = event.results[0][0].transcript;

            document.getElementById("waselMessage").textContent =
                "سمعتك تقولين: " + spokenText;
        };

        recognition.onerror = function () {
            document.getElementById("waselMessage").textContent =
                "لم أتمكن من سماعك. تأكدي من إذن الميكروفون.";
        };

        recognition.start();
    });

// Personal accessibility preferences
    panel.insertAdjacentHTML("beforeend", `
        <hr style="margin:15px 0">

        <button id="waselProfileButton"
            style="width:100%;padding:12px;background:#6554d9;color:white;border:0;border-radius:10px;cursor:pointer">
            ⚙️ اختر احتياجاتي
        </button>

        <div id="waselProfile" style="display:none;margin-top:12px">

            <p><strong>ما الأدوات التي تساعدك؟</strong></p>

            <label><input type="checkbox" value="visual"> 👁️ المكفوفون وضعاف البصر</label><br><br>

            <label><input type="checkbox" value="hearing"> 👂 الصم وضعاف السمع</label><br><br>

            <label><input type="checkbox" value="speech"> 💬 صعوبات النطق والتواصل</label><br><br>

            <label><input type="checkbox" value="learning"> 📚 صعوبات التعلم</label><br><br>

            <label><input type="checkbox" value="motor"> ♿ الإعاقات الحركية</label><br><br>

            <label><input type="checkbox" value="senior"> 👵 كبار السن</label><br><br>

            <label><input type="checkbox" value="multiple"> 💜 إعاقات متعددة</label><br><br>

            <button id="waselSaveProfile"
                style="width:100%;padding:12px;background:#6554d9;color:white;border:0;border-radius:10px;cursor:pointer">
                حفظ إعداداتي
            </button>

            <p id="waselProfileMessage" aria-live="polite"></p>
        </div>
    `);

    // Open and close preferences
    document.getElementById("waselProfileButton").addEventListener("click", function () {
        const profile = document.getElementById("waselProfile");
        profile.style.display =
            profile.style.display === "none" ? "block" : "none";
    });

    // Load saved preferences
    const savedPreferences =
        JSON.parse(localStorage.getItem("waselPreferences") || "[]");
// Apply saved accessibility preferences
    if (
        savedPreferences.includes("visual") ||
        savedPreferences.includes("senior")
    ) {
        document.body.style.fontSize = "115%";
    }

    if (savedPreferences.includes("motor")) {
        document.body.classList.add("wasel-keyboard-mode");

        document.addEventListener("keydown", function (event) {
            if (event.key === "Tab") {
                document.body.classList.add("wasel-keyboard-mode");
            }
        });
    }

    if (savedPreferences.includes("learning")) {
        document.body.classList.add("wasel-simple-mode");
    }
    document.querySelectorAll("#waselProfile input[type=checkbox]")
        .forEach(function (checkbox) {
            checkbox.checked = savedPreferences.includes(checkbox.value);
        });

    // Save preferences
    document.getElementById("waselSaveProfile").addEventListener("click", function () {

        const selected = Array.from(
            document.querySelectorAll("#waselProfile input:checked")
        ).map(function (checkbox) {
            return checkbox.value;
        });

        localStorage.setItem("waselPreferences", JSON.stringify(selected));

        document.getElementById("waselProfileMessage").textContent =
            selected.length
                ? "💜 تم حفظ احتياجاتك بنجاح!"
                : "لم تختَر أي احتياجات بعد.";
    });
});