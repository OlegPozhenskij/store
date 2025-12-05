document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cardsContainer');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImg = document.getElementById('modalImg');
    const modalDescription = document.getElementById('modalDescription');
    const modalPrice = document.getElementById('modalPrice');
    const closeBtn = document.querySelector('.close');

    // Функция для обработки загрузки изображения с fallback
    function loadImage(imgElement, src, alt) {
        imgElement.src = src;
        imgElement.alt = alt;
        imgElement.loading = 'lazy';  

        imgElement.onerror = () => {
            
            imgElement.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vdCBmb3VuZDwvdGV4dD48L3N2Zz4=';
            imgElement.style.objectFit = 'contain';
        };

        imgElement.onload = () => {
            imgElement.style.opacity = '1';
        };
    }

    // Рендер карточек
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
    <img src="${product.image}" alt="${product.title}">
    <div class="card-body">
        <h3 class="card-title">${product.title}</h3>
        <p class="card-text">${product.description}</p>
        <div class="card-footer">
            <div class="card-price">${product.price.toLocaleString()} ₽</div>
            <div class="btn" data-id="${product.id}">Подробнее</div>
        </div>
    </div>
`;
        container.appendChild(card);
    });

    // Открытие модального окна
    container.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn');
        if (!btn) return;

        const product = products.find(p => p.id == btn.dataset.id);
        if (!product) return;

        modalTitle.textContent = product.title;
        modalDescription.textContent = product.description;
        modalPrice.textContent = product.price.toLocaleString() + ' ₽';

        modalImg.style.opacity = '0';
        loadImage(modalImg, product.image, product.title);

        modal.style.display = 'block';
    });

    // Закрытие модального окна
    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = 'none';
    };

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
});