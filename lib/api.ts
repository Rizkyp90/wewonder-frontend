const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getTemplates(params = "") {
    // Kita pakai cache: 'no-store' dulu supaya data dari Laravel langsung update di Next.js tanpa nunggu cache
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