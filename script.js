const enableBtn = document.getElementById("btnEnable");
const notifyBtn = document.getElementById("btnNotify");

enableBtn.addEventListener("click", () => {
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            notifyBtn.disabled = false;
            alert("Notifications enabled! 🎉");
        } else {
            alert("Permission denied ❌");
        }
    });
});


notifyBtn.addEventListener("click", () => {
    new Notification("👋 Hey there!", {
        body: "This is a test notification!",
        icon: "https://cdn-icons-png.flaticon.com/512/1827/1827370.png"
    });
});