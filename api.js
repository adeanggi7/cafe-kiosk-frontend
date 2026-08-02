export const getAllMenus = async () => {
    const resp = await fetch("/api/menus");
    const menus = await resp.json();
    return menus;
};

export const createMenu = async (menu) => {
    const resp = await fetch("/api/menus", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(menu),
    });

    const result = await resp.json();
    return result;
};

export const updateMenu = async (menuId, menu) => {
    const resp = await fetch(`/api/menus/${menuId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(menu),
    });

    const result = await resp.text();
    return result;
};

export const deleteMenuById = async (menuId) => {
    const resp = await fetch(`/api/menus/${menuId}`, {
        method: "DELETE",
    });

    const result = await resp.text();
    return result;
};

export const createOrder = async (orderDetails) => {
    const resp = await fetch("/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(orderDetails),
    });

    const result = await resp.json();
    return result;
};