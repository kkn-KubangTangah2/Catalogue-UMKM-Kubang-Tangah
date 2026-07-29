// --- DATA MOCKUP ---
const STORE = {
    name: "UMKM Kubang Tangah",
    description: "Katalog produk unggulan dan kerajinan otentik karya masyarakat Desa Kubang Tangah, Lembah Segar. Dari tangan pengrajin lokal langsung ke Anda, mendukung ekonomi desa yang mandiri dan berdaya.",
    address: "Kantor Desa Kubang Tangah, Kec. Lembah Segar, Kota Sawahlunto, Sumatera Barat",
};

const CATEGORIES = ["Semua", "Kerupuk Ubi", "Kain Songket",];

// --- DATA PRODUK UMKM KUBANG TANGAH ---
// Total: 11 Usaha (8 Kerupuk Ubi, 3 Songket Tenun) | Asumsi ~3 produk per usaha

const PRODUCTS = [
    // ==========================================================
    // KATEGORI: Kerupuk Ubi (8 USAHA KERUPUK UBI)
    // ==========================================================

    // --- Kerupuk Ubi Kukus Tefi ---
    { id: 1, name: "Kerupuk Ubi Original", umkm: "Kerupuk Ubi Kukus Tefi", phone: "+6282382753723", category: "Kerupuk Ubi", description: "Kerupuk Ubi Kukus Tefi Original menghadirkan cita rasa gurih khas ubi dengan tekstur renyah yang nikmat. Ubi diolah melalui proses pengukusan sebelum menjadi kerupuk, memberikan karakter rasa yang khas. Cocok dinikmati kapan saja sebagai camilan maupun pelengkap hidangan.", image: "foto/Kerupuk Ubi Kukus Tefi.jpeg" },
    { id: 2, name: "Kerupuk Ubi Pedas", umkm: "Kerupuk Ubi Kukus Tefi", phone: "+6282382753723", category: "Kerupuk Ubi", description: "Kerupuk Ubi Kukus Tefi Pedas memadukan kerenyahan kerupuk ubi dengan sensasi pedas yang menggugah selera. Dibuat dari ubi yang dikukus dan diolah hingga menghasilkan kerupuk yang renyah dan gurih. Pilihan tepat bagi pencinta camilan dengan cita rasa pedas.", image: "foto/Kerupuk Ubi Kukus Tefi.jpeg" },

    // --- Kerupuk Kubang Yossy ---
    { id: 3, name: "Kerupuk Ubi Original", umkm: "Kerupuk Kubang Yossy", phone: "+6282269559404", category: "Kerupuk Ubi", description: "Kerupuk Kubang Yossy Original menawarkan perpaduan rasa gurih dan tekstur renyah yang nikmat. Dengan cita rasa yang ringan dan familiar, varian ini cocok menemani waktu santai ataupun menjadi pelengkap hidangan.", image: "foto/Kerupuk Kubang Yossy.jpeg" },
    { id: 4, name: "Kerupuk Ubi Pedas", umkm: "Kerupuk Kubang Yossy", phone: "+6282269559404", category: "Kerupuk Ubi", description: "Kerupuk Kubang Yossy Pedas menghadirkan kerenyahan kerupuk ubi dengan sensasi pedas yang pas. Cita rasa gurih berpadu dengan rasa pedas, menjadikannya pilihan camilan yang nikmat untuk menemani berbagai momen.", image: "foto/Kerupuk Kubang Yossy.jpeg" },
    // --- Do'a Mande ---
    { id: 5, name: "Kerupuk Ubi Original", umkm: "Do'a Mande", phone: "+6281374174927", category: "Kerupuk Ubi", description: "Do'a Mande Original hadir dengan cita rasa gurih dan tekstur renyah yang khas. Rasanya yang nikmat dan mudah dipadukan dengan berbagai hidangan menjadikannya pilihan yang cocok untuk camilan maupun teman makan.", image: "foto/Do'a Mande.jpeg" },
    { id: 6, name: "Kerupuk Ubi Pedas", umkm: "Do'a Mande", phone: "+6281374174927", category: "Kerupuk Ubi", description: "Do'a Mande Pedas menghadirkan perpaduan kerenyahan kerupuk ubi dengan sensasi pedas yang menggugah selera. Cocok bagi kamu yang menyukai camilan gurih dengan sentuhan rasa pedas.", image: "foto/Do'a Mande.jpeg" },
    // --- Usaha Dea Kerupuk Ubi Singkong Kubang ---
    { id: 7, name: "Kerupuk Ubi Original", umkm: "Usaha Dea Kerupuk Ubi Singkong Kubang", phone: "+6282381768293", category: "Kerupuk Ubi", description: "Usaha Dea Kerupuk Ubi Singkong Kubang Original menawarkan rasa gurih dengan tekstur renyah yang nikmat. Cita rasanya cocok untuk dinikmati sebagai camilan sehari-hari maupun sebagai pelengkap berbagai hidangan.", image: "foto/Usaha Dea Kerupuk Ubi Singkong Kubang.jpeg" },
    { id: 8, name: "Kerupuk Ubi Pedas", umkm: "Usaha Dea Kerupuk Ubi Singkong Kubang", phone: "+6282381768293", category: "Kerupuk Ubi", description: "Usaha Dea Kerupuk Ubi Singkong Kubang Pedas menghadirkan kerenyahan kerupuk dengan cita rasa gurih dan sensasi pedas yang menggugah selera. Pilihan tepat untuk pencinta camilan dengan rasa yang lebih berani.", image: "foto/Usaha Dea Kerupuk Ubi Singkong Kubang.jpeg" },
    // --- Kerupuk Kubang Rasa Bawang Bima & Tasya ---
    { id: 9, name: "Kerupuk Ubi Original", umkm: "Kerupuk Kubang Rasa Bawang Bima & Tasya", phone: "+6285265474072", category: "Kerupuk Ubi", description: "Kerupuk Kubang Rasa Bawang Bima & Tasya Original menghadirkan kerenyahan kerupuk ubi dengan cita rasa gurih dan aroma bawang yang khas. Perpaduan rasanya cocok dinikmati sebagai camilan maupun teman makan.", image: "foto/Kerupuk Kubang Rasa Bawang Bima & Tasya.jpeg" },
    { id: 10, name: "Kerupuk Ubi Pedas", umkm: "Kerupuk Kubang Rasa Bawang Bima & Tasya", phone: "+6285265474072", category: "Kerupuk Ubi", description: "Kerupuk Kubang Rasa Bawang Bima & Tasya Pedas memadukan cita rasa gurih dan aroma bawang dengan sensasi pedas yang menggugah selera. Renyah dan nikmat, cocok untuk menemani waktu santai.", image: "foto/Kerupuk Kubang Rasa Bawang Bima & Tasya.jpeg" },
    // --- Kerupuk Ubi Kubang Jeri ---
    { id: 11, name: "Kerupuk Ubi Original", umkm: "Kerupuk Ubi Kubang Jeri", phone: "+6282382383691", category: "Kerupuk Ubi", description: "Kerupuk Ubi Kubang Jeri Original menghadirkan cita rasa gurih dengan tekstur renyah yang nikmat. Varian ini cocok untuk dinikmati kapan saja, baik sebagai camilan maupun pelengkap hidangan.", image: "foto/Kerupuk Ubi Kubang Jeri.jpeg" },
    { id: 12, name: "Kerupuk Ubi Pedas", umkm: "Kerupuk Ubi Kubang Jeri", phone: "+6282382383691", category: "Kerupuk Ubi", description: "Kerupuk Ubi Kubang Jeri Pedas menawarkan kerenyahan kerupuk ubi dengan perpaduan rasa gurih dan sensasi pedas. Cocok untuk kamu yang menyukai camilan renyah dengan cita rasa yang lebih menggugah selera.", image: "foto/Kerupuk Ubi Kubang Jeri.jpeg" },
    // --- Kerupuk Kubang Rasa Bawang Tijah ---
    { id: 13, name: "Kerupuk Ubi Original", umkm: "Kerupuk Kubang Rasa Bawang Tijah", phone: "+6285363058862", category: "Kerupuk Ubi", description: "Kerupuk Kubang Rasa Bawang Tija Original menghadirkan kerenyahan kerupuk ubi dengan cita rasa gurih dan sentuhan bawang yang khas. Cocok dinikmati sebagai camilan atau pelengkap hidangan favorit.", image: "foto/Kerupuk Kubang Rasa Bawang Tijah.jpeg" },
    { id: 14, name: "Kerupuk Ubi Daun Bawang", umkm: "Kerupuk Kubang Rasa Bawang Tijah", phone: "+6285363058862", category: "Kerupuk Ubi", description: "Daun Bawang menghadirkan kerenyahan kerupuk ubi dengan cita rasa gurih dan aroma daun bawang yang khas. Memberikan sensasi rasa yang harum dan nikmat, cocok dinikmati sebagai camilan maupun pelengkap hidangan.", image: "foto/Kerupuk Kubang Rasa Bawang Tijah.jpeg" },
    // --- Kerupuk Ubi Super Cap Rangkiang ---
    { id: 15, name: "Kerupuk Ubi Original", umkm: "Kerupuk Ubi Super Cap Rangkiang", phone: "+625264632686", category: "Kerupuk Ubi", description: "Kerupuk Ubi Super Cap Rangkiang Original hadir dengan cita rasa gurih dan tekstur renyah yang khas. Dengan rasa yang nikmat dan cocok untuk berbagai suasana, kerupuk ini dapat menjadi camilan maupun pelengkap hidangan sehari-hari.", image: "foto/Kerupuk Ubi Super Cap Rangkiang.jpeg" },


    // ==========================================================
    // KATEGORI: Kain Songket (3 USAHA SONGKET TENUN)
    // ==========================================================

    // --- Najwa Songket ---
    { id: 25, name: "Baju Couple Tenun Silungkang (Kemeja Kombinasi & Outer Rompi Wanita)", umkm: "Najwa Songket", category: "Kain Songket", phone: "+6281374082234", description: "Kemeja lengan pendek berwarna hitam maskulin yang dipermanis dengan aksen panel vertikal Tenun Silungkang bernuansa emas/perak di bagian dada. Memberikan kesan rapi, profesional, namun tetap berbudaya Dan Luaran tanpa lengan berbahan dasar kain Tenun Silungkang berwarna dasar abu-abu perak dengan motif emas yang mewah. Sangat mudah dipadupadankan dengan manset atau atasan lengan panjang hitam di bagian dalam.", image: "foto/Najwa Songket.jpeg" },
    { id: 26, name: "Setelan Rok dan Selendang Tenun Silungkang Merah Klasik", umkm: "Najwa Songket", category: "Kain Songket", phone: "+6281374082234", description: "Tampil anggun dan memukau dengan Setelan Rok dan Selendang Tenun Silungkang persembahan dari Najwa Songket. Produk ini menonjolkan warna merah cerah yang berani dengan sentuhan motif benang emas yang mewah dan detail khas Silungkang. Seperti yang dikenakan oleh model, kain tenun ini sangat cantik jika dijadikan rok yang dipadukan dengan atasan tunik polos berwarna gelap, ditambah dengan selendang senada yang disampirkan di bahu untuk menambah kesan elegan. Sangat cocok digunakan untuk acara formal, kondangan, wisuda, maupun dipadukan dengan gaya semi-kasual untuk tampilan etnik yang lebih edgy dan kekinian.", image: "foto/Najwa Songket 2.jpeg" },
    // --- Karya Mandiri ---
    { id: 27, name: "Kain Lembaran Tenun Pandai Sikek Merah - Eksklusif Bordir Bunga", umkm: "Karya Mandiri", category: "Kain Songket", phone: "+6282164672185", description: "Saksikan kemewahan mahakarya pengrajin lokal melalui Kain Lembaran Tenun Pandai Sikek dari Karya Mandiri. Kain bernuansa merah marun ini ditenun dengan tingkat ketelitian yang sangat tinggi, menampilkan tepian motif benang emas (tumpal) yang padat, tegas, dan mewah khas Pandai Sikek. Daya tarik utama dari kain ini terletak pada sentuhan sulaman/bordir motif bunga warna-warni yang menjalar indah di bagian tengahnya. Detail kelopak bunga yang hidup dengan perpaduan warna merah muda, kuning, dan hijau memberikan kesan feminin, segar, dan berkelas. Kain lembaran ini sangat sempurna untuk dijadikan bahan dasar pembuatan busana adat, setelan kebaya premium, baju kurung, atau sebagai koleksi tekstil Nusantara yang bernilai seni tinggi.", image: "foto/Karya Mandiri.jpeg" },
    // --- Bagonse ---
    { id: 28, name: "Koleksi Kain Lembaran Tenun Silungkang Premium (Biru Teal & Merah Marun)", umkm: "Bagonse", category: "Kain Songket", phone: "+6285356281795", description: "Ciptakan busana impian Anda dengan keindahan warisan Nusantara melalui Koleksi Kain Tenun Silungkang Eksklusif persembahan dari Bagonse. Hadir dalam bentuk kain lembaran bermutu tinggi, koleksi ini menawarkan fleksibilitas tanpa batas bagi Anda untuk merancang berbagai macam gaya busana, baik tradisional maupun modern.", image: "foto/Bagonse.jpeg" },
];

// --- STATE ---
let activeCategory = "Semua";
let searchQuery = "";

// --- DOM ELEMENTS ---
const storeDescEl = document.getElementById("store-desc");
const storeAddressEl = document.getElementById("store-address");
const catContainer = document.getElementById("category-container");
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("searchInput");

// Modal Elements
const modal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModal");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalWaBtn = document.getElementById("modalWaBtn");

// --- INIT STORE INFO ---
function initStore() {
    storeDescEl.textContent = STORE.description;
    storeAddressEl.textContent = STORE.address;

}

// --- RENDER CATEGORIES ---
function renderCategories() {
    catContainer.innerHTML = "";
    CATEGORIES.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = `cat-btn ${activeCategory === cat ? 'active' : ''}`;
        btn.textContent = cat;
        btn.onclick = () => {
            activeCategory = cat;
            renderCategories(); // update active class
            renderProducts();
        };
        catContainer.appendChild(btn);
    });
}

// --- RENDER PRODUCTS ---
function renderProducts() {
    productGrid.innerHTML = "";
    
    const filtered = PRODUCTS.filter(p => {
        const matchCat = activeCategory === "Semua" || p.category === activeCategory;
        const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = `
            <div class="no-results">
                <h3>Belum ada koleksinya nih.</h3>
                <p>Coba cari dengan kata kunci lain yuk!</p>
                <button class="cat-btn active" style="margin-top:20px;" onclick="resetFilter()">Reset Filter</button>
            </div>
        `;
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement("button");
        card.className = "product-card";
        card.onclick = () => openModal(p);
        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${p.image}" alt="${p.name}">
                <div class="cat-tag">${p.category}</div>
            </div>
            <h3>${p.name}</h3>
            <p style="font-size: 13px; color: var(--primary-color); font-weight: 600; margin-top: 4px;">
                Oleh: ${p.umkm || "UMKM Kubang Tangah"} 
            </p>
        `;
        productGrid.appendChild(card);
    });
}

window.resetFilter = () => {
    searchQuery = "";
    searchInput.value = "";
    activeCategory = "Semua";
    renderCategories();
    renderProducts();
};

// --- SEARCH EVENT ---
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

// --- MODAL LOGIC ---
        function openModal(product) {
            modalImg.src = product.image;
            modalTag.textContent = product.category;
            modalTitle.textContent = product.name;
            
            // Kosongkan harga karena kita tidak ingin menampilkannya
            modalPrice.textContent = ""; 
            
            modalDesc.textContent = product.description;
            
            // 1. Ganti sapaan menggunakan nama UMKM (product.umkm)
            const waText = `Halo ${product.umkm}! Saya melihat produk ini di Katalog UMKM Kubang Tangah:\n\n*${product.name}*\n\nBoleh info harganya dan apakah stoknya masih tersedia?`;
            
            // 2. Ganti nomor tujuan menggunakan nomor WA pembuat (product.phone)
            modalWaBtn.href = `https://wa.me/${product.phone}?text=${encodeURIComponent(waText)}`;
            
            // 3. Ubah teks di tombol pop-up agar memanggil nama UMKM
            modalWaBtn.innerHTML = `<i data-feather="message-circle" style="width:18px;"></i> Hubungi ${product.umkm}`;
            
            // Wajib memuat ulang ikon setelah teks tombol diubah
            feather.replace(); 
            
            modal.classList.add("active");
            document.body.style.overflow = "hidden";
        }

function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
}

closeModalBtn.onclick = closeModal;
modal.onclick = (e) => {
    if(e.target === modal) closeModal();
};

// --- INITIALIZE ---
initStore();
renderCategories();
renderProducts();

// Initialize Feather Icons
feather.replace();