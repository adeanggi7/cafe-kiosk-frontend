import { getAllMenus, createMenu, updateMenu, deleteMenuById } from "./api.js";

let allMenus = [];
let editingMenuId = null;
let editingMenuOriginalName = "";

/* =========================
   1. 초기 실행
========================= */
document.addEventListener("DOMContentLoaded", async () => {
    allMenus = await getAllMenus();

    renderMenus();
    renderCategoryOptions();
    registerEventListeners();
});

/* =========================
   2. 이벤트 리스너 등록
========================= */
function registerEventListeners() {
    const addMenuBtn = document.getElementById("addMenuBtn");
    const closeAddMenuButton = document.getElementById("closeAddMenuButton");
    const menuCategory = document.getElementById("menuCategory");
    const addMenuForm = document.getElementById("addMenuForm");

    addMenuBtn.addEventListener("click", openAddMenuModal);
    closeAddMenuButton.addEventListener("click", closeMenuModal);
    menuCategory.addEventListener("change", handleCategoryChange);
    addMenuForm.addEventListener("submit", handleMenuFormSubmit);
}

/* =========================
   3. 메뉴 추가 모달 열기
   - 새 메뉴를 추가하는 상태로 모달을 연다.
   - editingMenuId를 null로 두어 현재 작업이 '추가'임을 표시한다.
========================= */
function openAddMenuModal() {
    const addMenuModal = document.getElementById("addMenuModal");
    const menuModalTitle = document.getElementById("menuModalTitle");
    const menuSubmitButton = document.getElementById("menuSubmitButton");

    editingMenuId = null;
    editingMenuOriginalName = "";

    menuModalTitle.textContent = "메뉴 추가";
    menuSubmitButton.textContent = "메뉴 추가";

    addMenuModal.style.display = "flex";
}

/* =========================
   4. 메뉴 수정 모달 열기
   - 수정 버튼을 누른 메뉴의 기존 정보를 form에 채운다.
   - editingMenuId에 수정할 메뉴 id를 저장한다.
   - editingMenuOriginalName에 수정 전 메뉴 이름을 저장한다.
========================= */
function openEditMenuModal(menu) {
    const addMenuModal = document.getElementById("addMenuModal");
    const menuModalTitle = document.getElementById("menuModalTitle");
    const menuSubmitButton = document.getElementById("menuSubmitButton");

    const menuName = document.getElementById("menuName");
    const menuPrice = document.getElementById("menuPrice");
    const menuCategory = document.getElementById("menuCategory");
    const customCategory = document.getElementById("customCategory");
    const customCategoryControl = document.getElementById("customCategoryControl");
    const menuImage = document.getElementById("menuImage");

    editingMenuId = menu.id;
    editingMenuOriginalName = menu.name;

    menuModalTitle.textContent = "메뉴 수정";
    menuSubmitButton.textContent = "메뉴 수정";

    renderCategoryOptions();

    menuName.value = menu.name;
    menuPrice.value = menu.price;
    menuImage.value = menu.image ?? "";

    const existingCategories = allMenus.map((item) => item.category);

    if (existingCategories.includes(menu.category)) {
        menuCategory.value = menu.category;
        customCategory.value = "";
        customCategoryControl.style.display = "none";
    } else {
        menuCategory.value = "custom";
        customCategory.value = menu.category;
        customCategoryControl.style.display = "flex";
    }

    addMenuModal.style.display = "flex";
}

/* =========================
   5. 카테고리 선택 변경 처리
   - 기존 카테고리를 선택하면 새 카테고리 입력창을 숨긴다.
   - '직접 추가'를 선택하면 새 카테고리 입력창을 보여준다.
========================= */
function handleCategoryChange() {
    const menuCategory = document.getElementById("menuCategory");
    const customCategoryControl = document.getElementById("customCategoryControl");

    if (menuCategory.value === "custom") {
        customCategoryControl.style.display = "flex";
    } else {
        customCategoryControl.style.display = "none";
    }
}

/* =========================
   6. 메뉴 form 제출 처리
   - editingMenuId가 없으면 메뉴 추가 POST 요청을 보낸다.
   - editingMenuId가 있으면 메뉴 수정 PUT 요청을 보낸다.
   - 추가/수정 전에 confirm 창으로 한 번 더 확인한다.
   - 수정 확인창에는 수정 전 메뉴 이름을 표시한다.
   - 작업 후 메뉴 목록과 카테고리 목록을 다시 렌더링한다.
========================= */
async function handleMenuFormSubmit(e) {
    e.preventDefault();

    const name = document.getElementById("menuName").value.trim();
    const price = Number(document.getElementById("menuPrice").value);
    const selectedCategory = document.getElementById("menuCategory").value;
    const customCategory = document.getElementById("customCategory").value.trim();
    const image = document.getElementById("menuImage").value.trim();

    const category =
        selectedCategory === "custom"
            ? customCategory
            : selectedCategory;

    if (selectedCategory === "custom" && customCategory === "") {
        alert("새 카테고리를 입력해주세요.");
        return;
    }

    const duplicatedMenu = allMenus.find((menu) => {
        const sameName =
            menu.name.trim().toLowerCase() === name.toLowerCase();

        const isNotEditingSelf =
            menu.id !== editingMenuId;

        return sameName && isNotEditingSelf;
    });

    if (duplicatedMenu) {
        alert("이미 존재하는 메뉴 이름입니다.");
        return;
    }

    const menuData = {
        name,
        price,
        category,
        image,
    };

    const confirmMessage = editingMenuId
        ? `${editingMenuOriginalName} 메뉴를 수정하시겠습니까?`
        : `${name} 메뉴를 추가하시겠습니까?`;

    const isConfirmed = confirm(confirmMessage);

    if (!isConfirmed) {
        return;
    }

    if (editingMenuId) {
        await updateMenu(editingMenuId, menuData);
    } else {
        await createMenu(menuData);
    }

    allMenus = await getAllMenus();

    renderMenus();
    renderCategoryOptions();
    closeMenuModal();
}

/* =========================
   7. 메뉴 목록 렌더링
   - 서버에서 받아온 allMenus 배열을 기준으로 관리자 페이지의 메뉴 리스트를 만든다.
   - 각 메뉴마다 수정 버튼과 삭제 버튼을 함께 표시한다.
========================= */
function renderMenus() {
    const menuList = document.getElementById("menuList");
    menuList.innerHTML = "";

    allMenus.forEach((menu) => {
        const menuItem = document.createElement("div");
        menuItem.className = "menu-item-admin";

        menuItem.innerHTML = `
            <div>${menu.name}</div>

            <div class="menu-actions">
                <button class="edit-menu-button" data-id="${menu.id}" type="button">
                    <i class="fas fa-edit"></i>
                    수정
                </button>

                <button class="delete-menu-button" data-id="${menu.id}" type="button">
                    <i class="fas fa-trash"></i>
                    삭제
                </button>
            </div>
        `;

        menuItem
            .querySelector(".edit-menu-button")
            .addEventListener("click", () => {
                openEditMenuModal(menu);
            });

        menuItem
            .querySelector(".delete-menu-button")
            .addEventListener("click", async () => {
                await deleteMenu(menu.id, menu.name);
            });

        menuList.appendChild(menuItem);
    });
}

/* =========================
   8. 카테고리 옵션 렌더링
   - 기존 메뉴 데이터에서 카테고리만 추출한다.
   - Set을 사용해 중복 카테고리를 제거한다.
   - 마지막에 '직접 추가' 옵션을 추가한다.
========================= */
function renderCategoryOptions() {
    const menuCategory = document.getElementById("menuCategory");

    menuCategory.innerHTML = `<option value="">선택하세요</option>`;

    const categories = [
        ...new Set(allMenus.map((menu) => menu.category)),
    ];

    categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        menuCategory.appendChild(option);
    });

    const customOption = document.createElement("option");
    customOption.value = "custom";
    customOption.textContent = "직접 추가";
    menuCategory.appendChild(customOption);
}

/* =========================
   9. 메뉴 모달 닫기
   - X 버튼을 눌렀을 때만 실행된다.
   - form 입력값을 초기화한다.
   - 직접 추가 카테고리 입력창을 숨긴다.
   - editingMenuId와 editingMenuOriginalName을 초기화한다.
   - 모달창을 화면에서 숨긴다.
========================= */
function closeMenuModal() {
    const addMenuModal = document.getElementById("addMenuModal");
    const addMenuForm = document.getElementById("addMenuForm");
    const customCategoryControl = document.getElementById("customCategoryControl");
    const menuModalTitle = document.getElementById("menuModalTitle");
    const menuSubmitButton = document.getElementById("menuSubmitButton");

    addMenuForm.reset();
    customCategoryControl.style.display = "none";

    editingMenuId = null;
    editingMenuOriginalName = "";

    menuModalTitle.textContent = "메뉴 추가";
    menuSubmitButton.textContent = "메뉴 추가";

    addMenuModal.style.display = "none";
}

/* =========================
   10. 메뉴 삭제
   - 삭제 버튼을 누르면 confirm 창으로 한 번 더 확인한다.
   - 확인을 누르면 서버에 DELETE 요청을 보내 메뉴를 삭제한다.
   - 삭제 후 메뉴 목록과 카테고리 옵션을 다시 렌더링한다.
========================= */
async function deleteMenu(menuId, menuName) {
    const isConfirmed = confirm(`${menuName} 메뉴를 삭제하시겠습니까?`);

    if (!isConfirmed) {
        return;
    }

    await deleteMenuById(menuId);

    allMenus = allMenus.filter((menu) => menu.id !== menuId);

    renderMenus();
    renderCategoryOptions();
}