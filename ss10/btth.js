let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },
    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
];

let choice;

do {
    choice = Number(prompt(`--- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ (Chuyển nhượng)
0. Thoát`));

    switch (choice) {

        case 1:
            console.log("=== DANH SÁCH ĐỘI BÓNG ===");
            if (squad.length === 0) {
                console.log("Đội bóng chưa có cầu thủ nào.");
            } else {
                squad.forEach(player => {
                    console.log(`Mã ${player.id} - ${player.name} (${player.position}) : ${player.goals} bàn`);
                });
            }
            break;

        case 2:
            let name = prompt("Nhập tên cầu thủ:");
            let goals = Number(prompt("Nhập số bàn thắng:"));
            let position = prompt("Nhập vị trí (FW/MF/DF/GK):");

            if (!name || isNaN(goals) || !position) {
                console.log("Dữ liệu nhập không hợp lệ!");
                break;
            }

            let newId = squad.length > 0 
                ? Math.max(...squad.map(p => p.id)) + 1 
                : 1;

            squad.push({
                id: newId,
                name: name.trim(),
                goals: goals,
                position: position.trim().toUpperCase()
            });

            console.log("Thêm cầu thủ thành công!");
            break;

        case 3:
            let searchId = Number(prompt("Nhập ID cần tìm:"));
            let foundPlayer = squad.find(player => player.id === searchId);

            if (foundPlayer) {
                console.log(`Mã ${foundPlayer.id} - ${foundPlayer.name} (${foundPlayer.position}) : ${foundPlayer.goals} bàn`);
            } else {
                console.log("Không tìm thấy cầu thủ.");
            }
            break;

        case 4:
            let updateId = Number(prompt("Nhập ID cầu thủ ghi bàn:"));
            let playerUpdate = squad.find(player => player.id === updateId);

            if (playerUpdate) {
                playerUpdate.goals += 1;
                console.log(`Đã cập nhật: ${playerUpdate.name} hiện có ${playerUpdate.goals} bàn.`);
            } else {
                console.log("Không tìm thấy cầu thủ.");
            }
            break;

        case 5:
            let deleteId = Number(prompt("Nhập ID cần xóa:"));
            let deleteIndex = squad.findIndex(player => player.id === deleteId);

            if (deleteIndex !== -1) {
                let removed = squad.splice(deleteIndex, 1);
                console.log(`Đã xóa cầu thủ ${removed[0].name} khỏi đội.`);
            } else {
                console.log("Không tìm thấy ID cần xóa.");
            }
            break;

        case 0:
            console.log("Cảm ơn bạn đã sử dụng chương trình!");
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
            break;
    }

} while (choice !== 0);