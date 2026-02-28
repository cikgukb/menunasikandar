const menuData = [
    {
        category: "Nasi",
        items: [
            { name: "Nasi Putih", price: "2.00", tag: "Basic", image: "images/nasi_putih.png" },
            { name: "Nasi Briyani", price: "4.50", tag: "Wajib Cuba", image: "images/nasi_briyani.png" }
        ]
    },
    {
        category: "Lauk Ayam",
        items: [
            { name: "Ayam Goreng Bawang", price: "5.50", tag: "Signature", image: "images/ayam_goreng_bawang.png" },
            { name: "Ayam Masak Merah", price: "5.50", tag: "Manis Pedas", image: "images/ayam_masak_merah.png" },
            { name: "Ayam Kurma", price: "5.50", tag: "Lemak Berkrim", image: "images/ayam_kurma.png" }
        ]
    },
    {
        category: "Lauk Daging & Kambing",
        items: [
            { name: "Daging Masak Hitam", price: "6.00", tag: "Padu", image: "images/daging_masak_hitam.png" },
            { name: "Kari Kambing", price: "8.00", tag: "Lembut", image: "images/kari_kambing.png" }
        ]
    },
    {
        category: "Seafood",
        items: [
            { name: "Kari Kepala Ikan", price: "15.00", tag: "Premium", image: "images/kari_kepala_ikan.png" },
            { name: "Sotong Kari (Besar)", price: "10.00", tag: "Chewy", image: "images/sotong_kari.png" },
            { name: "Udang Goreng", price: "12.00", tag: "Fresh", image: "images/udang_goreng.png" }
        ]
    },
    {
        category: "Sayur & Sampingan",
        items: [
            { name: "Kubis Goreng", price: "1.50", tag: "Wajib", image: "images/kubis_goreng.png" },
            { name: "Bendi Rebus", price: "1.00", tag: "Vege", image: "images/bendi_rebus.png" },
            { name: "Telur Rebus", price: "1.00", tag: "Senang" },
            { name: "Telur Masin", price: "1.50", tag: "Salty", image: "images/telur_masin.png" },
            { name: "Telur Dadar", price: "2.00", tag: "Panas" },
            { name: "Papadom", price: "1.00", tag: "Krup Krap", image: "images/papadom.png" }
        ]
    },
    {
        category: "Minuman",
        items: [
            { name: "Sirap Ais", price: "1.50", tag: "Sejuk", image: "images/sirap_ais.png" },
            { name: "Teh O Ais", price: "1.80", tag: "Segar" },
            { name: "Teh Tarik", price: "2.00", tag: "Kawkaw", image: "images/teh_tarik.png" },
            { name: "Limau Ais", price: "2.00", tag: "Menyegarkan" }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const menuContainer = document.getElementById('menu-container');

    let animationDelay = 0;

    menuData.forEach(section => {
        // Create Category Title
        const categoryWrapper = document.createElement('div');
        categoryWrapper.className = 'category-wrapper';

        const title = document.createElement('h2');
        title.className = 'category-title';
        title.textContent = section.category;

        const grid = document.createElement('div');
        grid.className = 'grid';

        // Create individual cards
        section.items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'flip-card';
            card.style.animationDelay = `${animationDelay}s`;
            animationDelay += 0.05; // stagger the fade in

            card.innerHTML = `
                <div class="flip-card-inner">
                    <div class="flip-card-front" ${item.image ? `style="background-image: url('${item.image}')"` : ''}>
                        ${item.image ? `<div class="front-overlay"></div>` : ''}
                        <h3 class="item-name">${item.name}</h3>
                        ${item.tag ? `<span class="item-badge">${item.tag}</span>` : ''}
                    </div>
                    <div class="flip-card-back">
                        <span class="price-label">Harga</span>
                        <div class="price-value">RM ${item.price}</div>
                    </div>
                </div>
            `;

            // Add click listener for mobile users (hover works for CSS, but toggle class is safer for touch)
            card.addEventListener('click', function () {
                this.classList.toggle('flipped');
            });

            grid.appendChild(card);
        });

        categoryWrapper.appendChild(title);
        categoryWrapper.appendChild(grid);
        menuContainer.appendChild(categoryWrapper);
    });
});
