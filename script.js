const translations = {
    ko: {
        navCollection: "컬렉션",
        navContact: "문의하기",
        heroTitle: "손끝에서 피어나는<br>일상의 우아함",
        heroSubtitle: "정성을 담아 만든 핸드메이드 팔찌 컬렉션",
        heroBtn: "작품 보기",
        collectionTitle: "Our Collection",
        footerDesc: "동네에서 만나는 나만의 작은 사치.",
        footerContact: "주문 문의: 010-0000-0000 (문자 환영)",
        modalDesc: "사장님께 직접 문자로 주문하실 수 있습니다!",
        modalSmsBtn: "문자로 주문하기",
        modalBankBtn: "계좌번호 보기",
        alertBank: "계좌번호: 국민은행 000-000-000000 사장님\n\n입금 후 문자를 남겨주시면 확인 후 연락드리겠습니다!",
        btnOrder: "주문하기"
    },
    en: {
        navCollection: "Collection",
        navContact: "Contact Us",
        heroTitle: "Elegance Blooming<br>at Your Fingertips",
        heroSubtitle: "Handcrafted bracelet collection made with care",
        heroBtn: "View Works",
        collectionTitle: "Our Collection",
        footerDesc: "Your own little luxury, right in the neighborhood.",
        footerContact: "Order Inquiry: 010-0000-0000 (Text welcomed)",
        modalDesc: "You can order directly from the owner via SMS!",
        modalSmsBtn: "Order via SMS",
        modalBankBtn: "View Bank Info",
        alertBank: "Bank Account: Kookmin Bank 000-000-000000\n\nPlease text us after depositing, and we will contact you!",
        btnOrder: "Order Now"
    }
};

const products = [
    {
        id: 1,
        name: { ko: '네이처 스톤 비즈 팔찌', en: 'Nature Stone Beaded Bracelet' },
        price: '25,000원',
        image: 'assets/bracelet_1_1776942696574.png',
        desc: { ko: '자연의 숨결을 담은 천연석 비즈', en: 'Natural stone beads with the breath of nature' }
    },
    {
        id: 2,
        name: { ko: '실버 다이아몬드 미니멀 팔찌', en: 'Silver Diamond Minimalist Bracelet' },
        price: '48,000원',
        image: 'assets/bracelet_2_1776943048055.png',
        desc: { ko: '우아하고 심플한 실버 포인트', en: 'Elegant and simple silver points' }
    },
    {
        id: 3,
        name: { ko: '로즈골드 레이어드 세트', en: 'Rose Gold Layered Set' },
        price: '32,000원',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        desc: { ko: '매일 착용하기 좋은 데일리 아이템', en: 'Great daily item to wear everyday' }
    }
];

let currentLang = 'ko';

document.addEventListener('DOMContentLoaded', () => {
    const langSwitch = document.getElementById('lang-switch');
    langSwitch.addEventListener('click', () => {
        currentLang = currentLang === 'ko' ? 'en' : 'ko';
        langSwitch.innerText = currentLang === 'ko' ? 'EN' : 'KR';
        updateLanguage();
    });

    const bankBtn = document.getElementById('bank-btn');
    bankBtn.addEventListener('click', () => {
        alert(translations[currentLang].alertBank);
    });

    renderProducts();
    updateLanguage();

    const modal = document.getElementById('order-modal');
    const closeBtn = document.querySelector('.close-btn');

    closeBtn.onclick = () => {
        modal.style.display = "none";
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});

function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ''; // Clear existing

    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card visible'; // Make them visible initially or keep observer
        card.style.animationDelay = `${index * 0.2}s`;
        
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name[currentLang]}" class="product-image" onerror="this.src='https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
            <div class="product-info">
                <h3 class="product-title" data-product-id="${product.id}">${product.name[currentLang]}</h3>
                <p class="product-price">${product.price}</p>
                <button class="btn-primary" onclick="openModal(${product.id})" data-i18n="btnOrder">${translations[currentLang].btnOrder}</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function updateLanguage() {
    // Update static texts
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            if (key === 'heroTitle') {
                el.innerHTML = translations[currentLang][key]; // For <br> support
            } else {
                el.innerText = translations[currentLang][key];
            }
        }
    });

    // Update product names
    products.forEach(product => {
        const titleEl = document.querySelector(`h3[data-product-id="${product.id}"]`);
        if (titleEl) {
            titleEl.innerText = product.name[currentLang];
        }
    });
}

function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('order-modal');
    document.getElementById('modal-product-name').innerText = product.name[currentLang];
    document.getElementById('modal-product-price').innerText = product.price;
    
    // Create SMS link
    const message = encodeURIComponent(`안녕하세요 사장님! 웹사이트 보고 연락드려요.\n\n주문상품: ${product.name.ko}\n가격: ${product.price}\n\n구매하고 싶습니다.`);
    const phone = "01000000000"; // Replace with actual number
    document.getElementById('sms-btn').href = `sms:${phone}?body=${message}`;
    
    modal.style.display = "flex";
}
