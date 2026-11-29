// ==========================================
// 1. تعريف عناصر الواجهة من الـ HTML
// ==========================================
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginFields = document.getElementById("loginFields");
const signupOnlyFields = document.getElementById("signupOnlyFields");
const submitAuthBtn = document.getElementById("submitAuthBtn");
const authForm = document.getElementById("authForm");

// عناصر الشريط العلوي والقائمة المنسدلة الجديدة
const userHeaderBar = document.getElementById("userHeaderBar");
const toggleProfileBtn = document.getElementById("toggleProfileBtn");
const dropdownProfileMenu = document.getElementById("dropdownProfileMenu");
const allGamesContainer = document.getElementById("allGamesContainer");
const addGameForm = document.getElementById("addGameForm");

let currentMode = "login"; // الوضع الافتراضي عند فتح الصفحة

// ==========================================
// 2. كود أزرار التنقل العلوية (Tabs)
// ==========================================
if (loginTab && signupTab) {
    signupTab.addEventListener("click", (e) => {
        e.preventDefault(); 
        currentMode = "signup";
        signupTab.classList.add("active");
        loginTab.classList.remove("active");
        if (loginFields) loginFields.style.display = "none";       
        if (signupOnlyFields) signupOnlyFields.style.display = "block"; 
        if (submitAuthBtn) submitAuthBtn.textContent = "إنشاء حساب جديد 🥏";
    });

    loginTab.addEventListener("click", (e) => {
        e.preventDefault(); 
        currentMode = "login";
        loginTab.classList.add("active");
        signupTab.classList.remove("active");
        if (loginFields) loginFields.style.display = "block";     
        if (signupOnlyFields) signupOnlyFields.style.display = "none";  
        if (submitAuthBtn) submitAuthBtn.textContent = "دخول للمنصة 🚀";
    });
}

// ==========================================
// 3. حارس فحص البيانات وتحديث الهيدر والـ Dropdown عند التسجيل
// ==========================================
if (authForm) {
    authForm.addEventListener("submit", (e) => {
        e.preventDefault(); 
        
        if (currentMode === "signup") {
            const signupName = document.getElementById("signupName").value.trim();
            const signupPhone = document.getElementById("signupPhone").value.trim();
            const nationalId = document.getElementById("signupNationalId").value.trim();
            const country = document.getElementById("signupCountry").value;
            const passwordVal = document.getElementById("registerPassword").value;
            const confirmPasswordVal = document.getElementById("confirmPassword").value;
            const role = document.querySelector('input[name="userRole"]:checked').value;
// 🌟 نظام توليد الرقم التسلسلي الذكي تلقائياً
            const randomNumber = Math.floor(1000 + Math.random() * 9000); // توليد 4 أرقام عشوائية
            let serialCode = "";

            if (role === "coach") {
                serialCode = `FH-COACH-${randomNumber}`; // رقم تسلسلي خاص بالمدرب
            } else {
                serialCode = `FH-PLAYER-${randomNumber}`; // رقم تسلسلي خاص بالمتدرب
            }            
            // 🌟 جلب خيار الجنس المختار (أنثى أو ذكر) لتحديد الإيموجي
            const gender = document.querySelector('input[name="userGender"]:checked').value;
            const genderIcon = gender === "female" ? "👩" : "👨";

            // فحص الشروط الأساسية
            if (!signupName || !signupPhone) {
                alert("❌ فضلاً أكملي كتابة الاسم ورقم الجوال.");
                return;
            }
            if (nationalId.length !== 10 || isNaN(nationalId)) {
                alert("❌ عذراً! رقم الهوية الوطنية أو الإقامة يجب أن يتكون من 10 أرقام.");
                return;
            }
            if (!country) {
                alert("❌ فضلاً اختاري بلد الإقامة من القائمة.");
                return;
            }
            if (passwordVal !== confirmPasswordVal) {
                alert("❌ عذراً! كلمتا المرور غير متطابقتين.");
                return;
            }
            if (passwordVal.length < 8) {
                alert("❌ يجب أن تتكون كلمة المرور من 8 خانات على الأقل.");
                return;
            }

            // 🌟 تحويل الشاشة سحرياً وإظهار بيانات اليوزر بالهيدر العلوي
            if (userHeaderBar) userHeaderBar.style.display = "block";
            document.getElementById("headerUserName").textContent = signupName;
            document.getElementById("headerUserIcon").textContent = genderIcon;

            // ملء حقول القائمة المنسدلة بالبيانات الشخصية
            document.getElementById("dropId").textContent = nationalId;
            document.getElementById("dropCountry").textContent = country === "SA" ? "المملكة العربية السعودية 🇸🇦" : country;
            document.getElementById("dropRole").textContent = role === "coach" ? "مدرب / كوتش 📋" : "متدرب / لاعب 🥏";
document.getElementById("dropSerial").textContent = serialCode;
            // إخفاء صندوق الدخول/التسجيل الكبير لأن اليوزر دخل بنجاح
            document.querySelector(".auth-container").style.display = "none";
            

// 🌟 3. هنا تستبدلين رسالة الـ Alert القديمة بهذه:
alert(`يا هلا بك في Frisbee Hub! 🎉\nتم إنشاء حسابك بنجاح.\n🔑 رقمك التسلسلي الخاص هو: ${serialCode}\n(تم حفظه في ملفك الشخصي بالركُن الفوقي)`);
            
        } else {
            alert("جاري التحقق من بيانات تسجيل الدخول... 🚀");
        }
    });
}

// ==========================================
// 4. تشغيل وفتح الـ Dropdown (الملف الشخصي) عند الضغط
// ==========================================
if (toggleProfileBtn && dropdownProfileMenu) {
    toggleProfileBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (dropdownProfileMenu.style.display === "none" || dropdownProfileMenu.style.display === "") {
            dropdownProfileMenu.style.display = "block";
        } else {
            dropdownProfileMenu.style.display = "none";
        }
    });
}

// ==========================================
// 5. نظام توليد كروت التمارين (لوحة الكابتن)
// ==========================================
if (addGameForm && allGamesContainer) {
    addGameForm.addEventListener("submit", (e) => {
        e.preventDefault(); 

        const selectedDay = document.getElementById("gameDay").value;
        const fieldName = document.getElementById("gameFieldName").value.trim();
        const gameTime = document.getElementById("gameTime").value.trim();
        const coachName = document.getElementById("gameCoach").value.trim();

        const newCardHTML = `
            <div class="game-card" style="margin-bottom: 20px; position: relative;">
                <button class="delete-game-btn" style="position: absolute; top: 10px; left: 10px; background-color: #ef4444; color: white; border: none; padding: 5px 10px; border-radius: 4px; font-family: 'Cairo', sans-serif; font-size: 12px; cursor: pointer; z-index: 10;">
                    إلغاء التمرين ❌
                </button>
                <div class="field-image-container">
                    <img src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?q=80&w=500" alt="Frisbee Field" class="field-image">
                    <span class="seats-badge">تمرين متاح 🎯</span>
                </div>
                <div class="game-content">
                    <h2 class="game-day">يوم ${selectedDay}</h2>
                    <h3 class="field-name">🏟️ ${fieldName}</h3>
                    <div class="game-details">
                        <p><strong>⏰ الوقت:</strong> ${gameTime}</p>
                        <p><strong>👤 المدرب:</strong> كابتن ${coachName}</p>
                    </div>
                    <div class="game-actions">
                        <button class="btn-join dynamically-added-btn">تسجيل حضور / Join 🥏</button>
                    </div>
                </div>
            </div>
        `;

        allGamesContainer.insertAdjacentHTML("afterbegin", newCardHTML);
        addGameForm.reset();
        alert("يا سلام يا كابتن! تم نشر التمرين الجديد للمجتمع 🥏🔥");
    });
}

// ==========================================
// 6. تشغيل أزرار الكروت (تسجيل حضور بالاحتقان داخل السجل + حذف التمرين)
// ==========================================
if (allGamesContainer) {
    allGamesContainer.addEventListener("click", (e) => {
        
        // أ. عند الضغط على زر "تسجيل حضور / Join"
        if (e.target && e.target.classList.contains("dynamically-added-btn")) {
            const gameCard = e.target.closest(".game-card");
            const dayText = gameCard.querySelector(".game-day").textContent;
            const fieldText = gameCard.querySelector(".field-name").textContent;

            // تحديث قائمة السجل الموجودة بالـ Dropdown الفوقي تلقائياً
            const historyList = document.getElementById("myGamesHistoryList");
            const noGamesMessage = document.getElementById("noGamesMessage");
            
            if (noGamesMessage) noGamesMessage.remove(); // حذف كلمة لم تسجل بعد

            const newHistoryItem = document.createElement("li");
            newHistoryItem.style.padding = "6px 0";
            newHistoryItem.style.borderBottom = "1px dashed #cbd5e1";
            newHistoryItem.style.color = "#1e293b";
            newHistoryItem.innerHTML = `✅ حجزت: <strong>${dayText}</strong> 🏟️ في ${fieldText}`;
            
            historyList.appendChild(newHistoryItem);
            alert(`كفو! تم تسجيل حضورك في تمرين (${dayText}) وحفظه في سجل تمارينك الخاص 🥏🏃‍♂️`);
        }

        // ب. عند الضغط على زر إلغاء وحذف التمرين (خاص بالكابتن)
        if (e.target && e.target.classList.contains("delete-game-btn")) {
            const confirmDelete = confirm("هل أنتِ متأكدة يا كابتن من إلغاء هذا التمرين وحذفه؟ 🛑");
            if (confirmDelete) {
                const gameCard = e.target.closest(".game-card");
                if (gameCard) {
                    gameCard.remove();
                    alert("تم إلغاء التمرين وحذفه بنجاح! 🗑️");
                }
            }
        }
    });
}