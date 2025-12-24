const htmlInput = document.getElementById("html-code");
const cssInput = document.getElementById("css-code");
const jsInput = document.getElementById("js-code");
const output = document.getElementById("output-screen");
const downloadBtn = document.getElementById("download-btn");
const toastContainer = document.getElementById("toast-container");

// وظيفة لإظهار تنبيه أنيق
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    toastContainer.appendChild(toast);
    
    // إخفاء التنبيه بعد 3 ثواني
    setTimeout(() => {
        toast.classList.add("hide");
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// تحديث العرض المباشر
function updatePreview() {
    const source = `
        <!DOCTYPE html>
        <html>
        <head><style>${cssInput.value}</style></head>
        <body>
            ${htmlInput.value}
            <script>try{${jsInput.value}}catch(e){console.error(e)}<\/script>
        </body>
        </html>
    `;
    output.srcdoc = source;
}

[htmlInput, cssInput, jsInput].forEach(el => el.addEventListener("input", updatePreview));

// وظيفة التحميل مع التنبيه المخصص
downloadBtn.onclick = () => {
    if (!htmlInput.value && !cssInput.value && !jsInput.value) {
        showToast("⚠️ يا عمي، اكتب كود أولاً عشان تحمّله!");
        return;
    }

    const downloadFile = (content, fileName, type) => {
        if (!content) return;
        const blob = new Blob([content], { type: type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        a.click();
        URL.revokeObjectURL(url);
    };

    downloadFile(htmlInput.value, "index.html", "text/html");
    downloadFile(cssInput.value, "style.css", "text/css");
    downloadFile(jsInput.value, "script.js", "text/javascript");
    
    showToast("✅ تم بدء تحميل الملفات بنجاح!");
};

document.getElementById("toggle-btn").onclick = () => {
    document.getElementById("editors-container").classList.toggle("hidden");
};

updatePreview();