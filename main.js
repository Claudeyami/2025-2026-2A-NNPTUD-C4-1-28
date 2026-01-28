/**
 * Dự án: Hiển thị sản phẩm từ API
 * Sinh viên: Hồ Châu Thành
 * MSSV: 2280602933
 */

const API_URL = 'https://api.escuelajs.co/api/v1/products';

// Hàm lấy dữ liệu từ API
async function loadProducts() {
    try {
        const response = await fetch(API_URL); // Bước 1: Fetch dữ liệu
        const data = await response.json();    // Bước 2: Chuyển đổi sang Object
        
        // Ẩn dòng thông báo đang tải
        const loadingElement = document.getElementById('loading');
        if (loadingElement) loadingElement.style.display = 'none';

        renderUI(data); // Bước 3: Hiển thị lên màn hình
    } catch (error) {
        const loadingElement = document.getElementById('loading');
        if (loadingElement) loadingElement.innerText = "Lỗi khi tải dữ liệu!";
        console.error("Lỗi API:", error);
    }
}

// Hàm render dữ liệu ra giao diện
function renderUI(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = products.map(item => `
        <div class="card">
            <div class="image-box">
                <span class="badge">${item.category.name}</span>
                <img src="${item.images[0]}" alt="${item.title}" onerror="this.src='https://placehold.co/400x400?text=No+Image'">
            </div>
            <div class="content">
                <div class="title">${item.title}</div>
                <div class="price">$${item.price}</div>
            </div>
        </div>
    `).join('');
}

// Kích hoạt hàm khi trang web sẵn sàng
loadProducts();