
// ========================================================
// 1. KHỞI TẠO NHÂN VẬT
// ========================================================

let name = "NGUYỄN HUY CƯỜNG";
let MSSV = "89252002051";

document.write(
    "Tôi tên là " + name + ". MSSV: " + MSSV +
    ", sẽ quyết tâm trở thành một anh hùng JS!"
);

// ========================================================
// 2. KHỞI TẠO LEVEL VÀ KINH NGHIỆM
// ========================================================

let level = 1;
let xp = 0;
let skillPoints = 5;

level++;

xp = 150 * (level - 1) + 200;
skillPoints = skillPoints + xp / 10;

document.write("<br>" + name + " sẽ là Anh Hùng Javascript.");
document.write("<br>Cấp độ hiện tại của bạn là " + level);

// ========================================================
// 3. TÍNH TOÁN CHỈ SỐ NHÂN VẬT
// ========================================================

let strength = 0.6 * skillPoints + 0.1 * xp;
let agility = 0.2 * skillPoints + 0.2 * xp;
let intel = 0.2 * skillPoints + 10 * level;

document.write("<br>Chỉ số strength của bạn là " + strength);
document.write("<br>Chỉ số agility của bạn là " + agility);
document.write("<br>Chỉ số intel của bạn là " + intel);

// ========================================================
// 4. KIỂM TRA TRÍ NHỚ NGƯỜI CHƠI
// ========================================================

level++;
xp = xp + 200;

document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp " + level + "!");

let tenNhap = prompt("Bạn tên gì?", "");

if (String(tenNhap ?? "").trim().toUpperCase() === name) {
    console.log("Chính xác! Bạn có trí nhớ rất tốt! Intel +5!");
    intel += 5;
} else {
    console.log("Tệ thật! Tên chính mình mà không nhớ sao?! Intel -5!");
    intel -= 5;
}

// ========================================================
// 5. LỰA CHỌN PHÂN CẤP NHÂN VẬT
// ========================================================

let luaChon = prompt(
    "Bạn muốn chọn phân cấp nào?\na: Chiến Binh | b: Sát Thủ | c: Thợ Săn",
    ""
);

luaChon = (luaChon || "").trim().toLowerCase();

let phanCap = "";

switch (luaChon) {
    case "a":
        phanCap = "Chiến Binh";
        strength += 15;
        agility -= 10;
        intel -= 5;
        break;

    case "b":
        phanCap = "Sát Thủ";
        strength -= 15;
        agility += 10;
        intel += 5;
        break;

    case "c":
        phanCap = "Thợ Săn";
        strength += 15;
        agility -= 10;
        break;

    default:
        phanCap = "Chưa chọn phân cấp hợp lệ";
        alert("Lựa chọn không hợp lệ! Bạn sẽ giữ nguyên chỉ số.");
        break;
}

document.write("<br>Phân cấp của bạn: " + phanCap);

// ========================================================
// 6. NÂNG CẤP NHÂN VẬT LÊN CẤP 4
// ========================================================

level++;
xp += 700;

document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp " + level + "!");

// ========================================================
// 7. CHUẨN BỊ TRƯỚC KHI CHIẾN ĐẤU
// ========================================================

level = 5;

let health = level + 100;

console.log("Strength:", strength);
console.log("Agility:", agility);
console.log("Intel:", intel);
console.log("Health:", health);

// ========================================================
// 8. THÔNG TIN ĐỐI THỦ: RỒNG GIÀ
// ========================================================

/*
Rồng Già:
Chậm chạp và yếu ớt hơn so với đồng loại,
nhưng vẫn rất nguy hiểm với khả năng phun lửa.
*/

let dragonHealth = 600;
let dragonStr = 100;
let dragonAgi = 15;
let dragonInt = 80;

// ========================================================
// 9. BẮT ĐẦU TRẬN CHIẾN
// ========================================================

let gameContinue = true;

while (gameContinue) {

    // ----------------------------------------------------
    // ANH HÙNG TẤN CÔNG
    // ----------------------------------------------------

    let heroHit = Math.random() * 100 > dragonAgi;

    if (heroHit) {

        let heroCritical = Math.random() * 100 < intel;

        // Chí mạng gây tổng sát thương gấp 2 lần
        let heroDamage = heroCritical ? strength * 2 : strength;

        dragonHealth = dragonHealth - heroDamage;

        if (heroCritical) {
            alert(
                "CHÍ MẠNG! Bạn gây tổng sát thương " +
                heroDamage + " điểm cho Rồng!"
            );
        } else {
            alert(
                "TRẢM LONG! Bạn gây sát thương " +
                heroDamage + " điểm cho Rồng!"
            );
        }

    } else {
        alert("XÍ HỤT! Rồng đã lượn tránh được đòn tấn công của Bạn!");
    }

    // ----------------------------------------------------
    // KIỂM TRA RỒNG ĐÃ BỊ ĐÁNH BẠI CHƯA
    // ----------------------------------------------------

    if (dragonHealth <= 0) {
        gameContinue = false;
        alert("CHIẾN THẮNG!!! Chúc mừng bạn đã chiến thắng!!!");
        break;
    }

    // ----------------------------------------------------
    // RỒNG TẤN CÔNG
    // ----------------------------------------------------

    let dragonHit = Math.random() * 100 > agility;

    if (dragonHit) {

        let dragonCritical = Math.random() * 100 < dragonInt;

        // Chí mạng gây tổng sát thương gấp 2 lần
        let dragonDamage = dragonCritical ? dragonStr * 2 : dragonStr;

        health = health - dragonDamage;

        if (dragonCritical) {
            alert(
                "CHÍ MẠNG! Rồng gây tổng sát thương " +
                dragonDamage + " điểm cho Bạn!"
            );
        } else {
            alert(
                "HỎA CẦU! Rồng gây sát thương " +
                dragonDamage + " điểm cho Bạn!"
            );
        }

    } else {
        alert("XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!");
    }

    // ----------------------------------------------------
    // KIỂM TRA ANH HÙNG CÒN SỐNG HAY KHÔNG
    // ----------------------------------------------------

    if (health <= 0) {
        gameContinue = false;

        alert(
            "THẤT BẠI!!! Chúc mừng bạn đã có tên trên menu món tối của Rồng: " +
            "Hiệp sĩ nướng lá lốt!"
        );
    }
}

