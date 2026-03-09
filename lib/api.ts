const API_URL = process.env.NEXT_PUBLIC_API_URL;

// --- TEMPLATES & CATEGORIES ---

export async function getTemplates(params = "") {
    const res = await fetch(`${API_URL}/templates?${params}`, {
        cache: 'no-store' 
    });
    if (!res.ok) throw new Error("Failed to fetch templates");
    return res.json();
}

export async function getCategories() {
    const res = await fetch(`${API_URL}/categories`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
}

// --- CART SYSTEM (Sesuai CartController) ---

// 1. Ambil isi keranjang (Untuk Navbar & Page Cart)
// Sesuai Route: Route::get('/cart', [CartController::class, 'index']);
export async function getCart(identifier: string) {
    const res = await fetch(`${API_URL}/cart?identifier=${identifier}`, {
        cache: 'no-store'
    });
    if (!res.ok) throw new Error("Failed to fetch cart");
    return res.json();
}

// 2. Tambah ke keranjang
// Sesuai Route: Route::post('/cart/add', [CartController::class, 'store']);
export async function addToCart(identifier: string, templateId: number) {
    const res = await fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, template_id: templateId }),
    });
    if (!res.ok) throw new Error("Failed to add to cart");
    return res.json();
}

// 3. Hapus item dari keranjang
// Sesuai Route: Route::delete('/cart/remove/{id}', [CartController::class, 'destroy']);
export async function removeFromCart(cartId: number) {
    const res = await fetch(`${API_URL}/cart/remove/${cartId}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error("Failed to remove item");
    return res.json();
}

// --- CHECKOUT ---

// Sesuai Route: Route::post('/checkout', [TransactionController::class, 'checkout']);
export async function checkout(payload: { 
    identifier: string, 
    first_name: string, 
    last_name: string, 
    email: string 
}) {
    const res = await fetch(`${API_URL}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Checkout failed");
    return res.json();
}