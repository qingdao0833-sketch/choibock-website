const products = [
    {
        id: 1,
        name: '네이처 스톤 비즈 팔찌',
        price: '25,000원',
        image: 'assets/bracelet_1_1776942696574.png',
        desc: '자연의 숨결을 담은 천연석 비즈'
    },
    {
        id: 2,
        name: '실버 다이아몬드 미니멀 팔찌',
        price: '48,000원',
        image: 'assets/bracelet_2_1776943048055.png',
        desc: '우아하고 심플한 실버 포인트'
    },
    {
        id: 3,
        name: '로즈골드 레이어드 세트',
        price: '32,000원',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        desc: '매일 착용하기 좋은 데일리 아이템'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid');
    const modal = document.getElementById('order-modal');
    const closeBtn = document.querySelector('.close-btn');
    
    // Fetch exact filenames from assets dir using a simple hack or just use what we have
    // We will just replace the * with actual filenames if we know them, but since we copied, let's see.
    // I'll dynamically render them.

    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.2}s`;
        
        let imgSrc = product.image;
        if(imgSrc.includes('*')) {
            // we will replace this later when we know the exact name, for now it will just break.
            // Wait, I can just use JS to handle it, but I don't have directory listing in JS.
        }

        card.innerHTML = `
            <img src="${imgSrc}" alt="${product.name}" class="product-image" onerror="this.src='https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <button class="btn-primary" onclick="openModal('${product.name}', '${product.price}')">주문하기</button>
            </div>
        `;
        grid.appendChild(card);

        // Intersection Observer for fade-in animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        });
        observer.observe(card);
    });

    closeBtn.onclick = () => {
        modal.style.display = "none";
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});

function openModal(name, price) {
    const modal = document.getElementById('order-modal');
    document.getElementById('modal-product-name').innerText = name;
    document.getElementById('modal-product-price').innerText = price;
    
    // Create SMS link
    const message = encodeURIComponent(`안녕하세요 사장님! 웹사이트 보고 연락드려요.\n\n주문상품: ${name}\n가격: ${price}\n\n구매하고 싶습니다.`);
    const phone = "01000000000"; // Replace with actual number
    document.getElementById('sms-btn').href = `sms:${phone}?body=${message}`;
    
    modal.style.display = "flex";
}
