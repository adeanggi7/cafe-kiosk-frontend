/* =========================
   1. 서버 데이터 가져오기
========================= */
import { createOrder, getAllMenus } from "./api.js";

/* =========================
   2. 전역 데이터
========================= */
let allMenus = [];
let orderItems = [];
let selectedPaymentMethod = "";

const adminLoginBtn = document.getElementById("adminLoginBtn");
const loginModal = document.getElementById("loginModal");
const closeButton = document.getElementById("closeButton");
const loginForm = document.getElementById("loginForm");
const paymentButton = document.getElementById("paymentButton");
const paymentModal = document.getElementById("paymentModal");
const closePMT = document.getElementById("closePMT");
const paymentConfirmBtn = document.getElementById("paymentConfirmBtn");
const newOrderButton = document.getElementById("newOrderButton");

/* =========================
   3. 초기 실행
========================= */
document.addEventListener("DOMContentLoaded", async () => {
    allMenus = await getAllMenus();

    renderCategoryButtons();
    renderMenus();
    renderOrder();

    document.getElementById("resetButton").addEventListener("click", resetOrder);

    // window.addEventListener("click", (e) => {
    //     console.log("e.target", e.target);
    //     if (e.target === loginModal) {
    //         loginModal.style.display = "none";
    //     }
    // });

    adminLoginBtn.addEventListener("click", () => {
        loginModal.style.display = "flex";
    });

    closeButton.addEventListener("click", closeLoginModal);
    loginForm.addEventListener("submit", handleLoginSubmit);

    paymentButton.addEventListener("click", openPaymentModal);
    closePMT.addEventListener("click", closePaymentModal);
    paymentConfirmBtn.addEventListener("click", processPayment);
    newOrderButton.addEventListener("click", startNewOrder);

    document.querySelectorAll(".payment-method-button").forEach((button) => {
        button.addEventListener("click", () => {
            selectPaymentMethod(button);
        });
    });
});

//05월 07일 2번 과제
/*DOMContentLaded 이벤트는 HTML 문서의 구조가 모두 만들어졌을 때 실행되는 이벤트로,
즉, 브라우저가 HTML을 위에서 아래로 읽으면서 DOM을 만들고, 그 작업이 끝나면 DOMContentLoaded 이벤트가 발생함.
*/


/* =========================
   4. 카테고리 버튼 렌더링
========================= */
const renderCategoryButtons = () => {
    const categoryButtons = document.getElementById("categoryButtons");
    categoryButtons.innerHTML = "";

    const categories = [
        "all",
        ...new Set(allMenus.map((menu) => menu.category)),
    ];

    categories.forEach((category) => {
        const button = document.createElement("button");
        button.className = "category-button";
        button.textContent = category === "all" ? "전체" : category;

        button.addEventListener("click", () => {
            document
                .querySelectorAll(".category-button")
                .forEach((btn) => btn.classList.remove("active"));

            button.classList.add("active");
            renderMenus(category);
        });

        categoryButtons.appendChild(button);
    });

    categoryButtons.querySelector("button")?.classList.add("active");
};

/* =========================
   5. 메뉴 목록 렌더링
========================= */
const renderMenus = (category = "all") => {
    const menuList = document.getElementById("menuList");
    menuList.innerHTML = "";

    const filteredMenus =
        category === "all"
            ? allMenus
            : allMenus.filter((menu) => menu.category === category);

    filteredMenus.forEach((menu) => {
        const menuElm = document.createElement("div");
        menuElm.className = "menu-card";

        menuElm.innerHTML = `
            <div class="menu-image">
                ${menu.image
                ? `<img src="${menu.image}" alt="${menu.name}" />`
                : "이미지 없음"
            }
            </div>

            <div class="menu-info">
                <h3>${menu.name}</h3>
                <p class="category">${menu.category}</p>
                <p class="price">₩${menu.price.toLocaleString()}</p>
            </div>
        `;

        menuElm.addEventListener("click", () => {
            addToOrder(menu);
        });

        menuList.appendChild(menuElm);
    });
};

/* =========================
   6. 장바구니 데이터 조작
========================= */
const addToOrder = (menu) => {
    const existingItem = orderItems.find((item) => item.id === menu.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        orderItems.push({
            id: menu.id,
            name: menu.name,
            price: menu.price,
            quantity: 1,
        });
    }

    renderOrder();
};

const increaseOrderQuantity = (menu) => {
    const item = orderItems.find((item) => item.id === menu.id);

    if (!item) {
        return;
    }

    item.quantity += 1;
    renderOrder();
};

const decreaseOrderQuantity = (menu) => {
    const item = orderItems.find((item) => item.id === menu.id);

    if (!item) {
        return;
    }

    item.quantity -= 1;

    if (item.quantity <= 0) {
        orderItems = orderItems.filter((item) => item.id !== menu.id);
    }

    renderOrder();
};

const removeFromOrder = (menu) => {
    orderItems = orderItems.filter((item) => item.id !== menu.id);
    renderOrder();
};

const resetOrder = () => {
    orderItems = [];
    renderOrder();
};

/* =========================
   7. 장바구니 화면 렌더링
========================= */
const renderOrder = () => {
    const orderList = document.getElementById("orderList");
    const totalPriceElm = document.getElementById("totalPrice");
    const totalQuantityElm = document.getElementById("totalQuantity");

    orderList.innerHTML = "";

    if (orderItems.length === 0) {
        orderList.innerHTML = `<p class="empty-order">선택한 메뉴가 없습니다.</p>`;
        totalPriceElm.textContent = "₩0";
        totalQuantityElm.textContent = "0";
        return;
    }

    let totalPrice = 0;
    let totalQuantity = 0;

    orderItems.forEach((item) => {
        totalPrice += item.price * item.quantity;
        totalQuantity += item.quantity;

        const orderItemElm = document.createElement("div");
        orderItemElm.className = "order-item";

        orderItemElm.innerHTML = `
            <div class="order-item-info">
                <strong>${item.name}</strong>
                <span>₩${(item.price * item.quantity).toLocaleString()}</span>
            </div>

            <div class="order-item-actions">
                <button class="minus-button">-</button>
                <span>${item.quantity}개</span>
                <button class="plus-button">+</button>
                <button class="delete-button">삭제</button>
            </div>
        `;

        orderItemElm
            .querySelector(".minus-button")
            .addEventListener("click", () => {
                decreaseOrderQuantity(item);
            });

        orderItemElm
            .querySelector(".plus-button")
            .addEventListener("click", () => {
                increaseOrderQuantity(item);
            });

        orderItemElm
            .querySelector(".delete-button")
            .addEventListener("click", () => {
                removeFromOrder(item);
            });

        orderList.appendChild(orderItemElm);
    });

    totalPriceElm.textContent = `₩${totalPrice.toLocaleString()}`;
    totalQuantityElm.textContent = totalQuantity;
};

/* =========================
   8. 로그인 입력값 초기화
========================= */
const clearLoginInputs = () => {
    const username = document.getElementById("username");
    const password = document.getElementById("password");

    username.value = "";
    password.value = "";
};

/* =========================
   9. 로그인 모달 닫기
========================= */
const closeLoginModal = (e) => {
    e.preventDefault();

    clearLoginInputs();
    loginModal.style.display = "none";
};

/* =========================
   10. 관리자 로그인 처리
========================= */
const handleLoginSubmit = (e) => {
    e.preventDefault();

    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const categoryButtons = document.getElementById("categoryButtons");

    if (username.value === "admin" && password.value === "admin") {
        loginModal.style.display = "none";
        clearLoginInputs();

        resetOrder();
        renderMenus();

        document
            .querySelectorAll(".category-button")
            .forEach((btn) => btn.classList.remove("active"));

        categoryButtons.querySelector("button")?.classList.add("active");

        window.location.href = "admin.html";
    } else {
        alert("사용자명 또는 비밀번호가 올바르지 않습니다.");
    }
};

/* =========================
   11. 결제 모달 열기
   - 주문 내역이 비어 있으면 결제를 진행하지 않는다.
========================= */
function openPaymentModal() {
    if (orderItems.length === 0) {
        alert("결제할 메뉴가 없습니다.");
        return;
    }

    selectedPaymentMethod = "";

    document.getElementById("paymentStep").style.display = "block";
    document.getElementById("receiptStep").style.display = "none";

    document
        .querySelectorAll(".payment-method-button")
        .forEach((button) => button.classList.remove("active"));

    paymentModal.style.display = "flex";
}

/* =========================
   12. 결제 모달 닫기
========================= */
function closePaymentModal() {
    paymentModal.style.display = "none";
}

/* =========================
   13. 결제 방법 선택
========================= */
function selectPaymentMethod(button) {
    document
        .querySelectorAll(".payment-method-button")
        .forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");
    selectedPaymentMethod = button.dataset.method;
}

/* =========================
   14. 결제 처리
   - 주문 정보를 서버에 저장하고 영수증을 보여준다.
========================= */
async function processPayment() {
    if (orderItems.length === 0) {
        alert("결제할 메뉴가 없습니다.");
        return;
    }

    if (!selectedPaymentMethod) {
        alert("결제 방법을 선택해주세요.");
        return;
    }

    const isConfirmed = confirm(`${selectedPaymentMethod}로 결제하시겠습니까?`);

    if (!isConfirmed) {
        return;
    }

    const orderDetails = orderItems.map((item) => ({
        menu_id: item.id,
        quantity: item.quantity,
    }));

    try {
        const result = await createOrder(orderDetails);

        showReceipt(result, selectedPaymentMethod);
        resetOrder();
    } catch (error) {
        console.log(error);
        alert("결제 처리 중 오류가 발생했습니다.");
    }
}

/* =========================
   15. 영수증 화면 렌더링
   - 서버에서 받은 주문 결과와 현재 주문 내역을 바탕으로 영수증을 만든다.
========================= */
function showReceipt(orderResult, paymentMethod) {
    const receiptOrderId = document.getElementById("receiptOrderId");
    const receiptOrderTime = document.getElementById("receiptOrderTime");
    const receiptPaymentMethod = document.getElementById("receiptPaymentMethod");
    const receiptItems = document.getElementById("receiptItems");
    const receiptTotalPrice = document.getElementById("receiptTotalPrice");

    const now = new Date();

    let orderId = "";

    if (orderResult && orderResult.orderId) {
        orderId = `#CAFE-${String(orderResult.orderId).slice(0, 4)}`;
    } else {
        orderId = `#CAFE-${Date.now().toString().slice(-4)}`;
    }

    let totalPrice = 0;

    orderItems.forEach((item) => {
        totalPrice += item.price * item.quantity;
    });

    receiptOrderId.textContent = orderId;
    receiptOrderTime.textContent = now.toLocaleTimeString("ko-KR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
    receiptPaymentMethod.textContent = paymentMethod;

    receiptItems.innerHTML = "";

    orderItems.forEach((item) => {
        const receiptItem = document.createElement("div");
        receiptItem.className = "receipt-item";

        receiptItem.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <strong>₩${(item.price * item.quantity).toLocaleString()}</strong>
        `;

        receiptItems.appendChild(receiptItem);
    });

    receiptTotalPrice.textContent = `₩${totalPrice.toLocaleString()}`;

    document.getElementById("paymentStep").style.display = "none";
    document.getElementById("receiptStep").style.display = "flex";
}

/* =========================
   16. 새로운 주문 시작
   - 영수증 모달을 닫고 결제 상태를 초기화한다.
========================= */
function startNewOrder() {
    selectedPaymentMethod = "";
    paymentModal.style.display = "none";

    document.getElementById("paymentStep").style.display = "block";
    document.getElementById("receiptStep").style.display = "none";

    document
        .querySelectorAll(".payment-method-button")
        .forEach((button) => button.classList.remove("active"));
}
