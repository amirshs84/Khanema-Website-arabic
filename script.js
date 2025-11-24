// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slider-content');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

// Event listeners for slider navigation
document.querySelector('.slider-next')?.addEventListener('click', nextSlide);
document.querySelector('.slider-prev')?.addEventListener('click', prevSlide);

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Auto-play slider
let autoPlayInterval = setInterval(nextSlide, 5000);

// Pause auto-play on hover
document.querySelector('.main-slider')?.addEventListener('mouseenter', () => {
    clearInterval(autoPlayInterval);
});

document.querySelector('.main-slider')?.addEventListener('mouseleave', () => {
    autoPlayInterval = setInterval(nextSlide, 5000);
});

// Search functionality
document.querySelector('.search-btn')?.addEventListener('click', () => {
    const searchInput = document.querySelector('.search-bar input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        console.log('البحث عن:', searchTerm);
        // Add your search logic here
    }
});

// Enter key for search
document.querySelector('.search-bar input')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = e.target.value.trim();
        if (searchTerm) {
            console.log('البحث عن:', searchTerm);
            // Add your search logic here
        }
    }
});

// Shopping cart functionality with localStorage
// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Normalize Persian/Arabic-Indic digits to English
function toEnglishDigits(str) {
    if (!str) return '';
    const persian = '۰۱۲۳۴۵۶۷۸۹';
    const arabic = '٠١٢٣٤٥٦٧٨٩';
    return String(str)
        .replace(/[۰-۹]/g, ch => String(persian.indexOf(ch)))
        .replace(/[٠-٩]/g, ch => String(arabic.indexOf(ch)));
}

// Update badge on page load
function updateCartBadge() {
    const badge = document.querySelector('.badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Add product to cart
function addProductToCart(product) {
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            priceNumber: typeof product.priceNumber === 'number' ? product.priceNumber : parseInt(toEnglishDigits(String(product.price)).replace(/\D/g, '')) || 0,
            oldPrice: product.oldPrice,
            image: product.image,
            quantity: 1,
            discount: product.discount
        });
    }
    
    saveCart();
}

// Update badge on page load
updateCartBadge();

// Wishlist Management System
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Update wishlist badge
function updateWishlistBadge() {
    const badge = document.querySelector('.wishlist-badge');
    if (badge) {
        badge.textContent = wishlist.length;
    }
}

// Save wishlist to localStorage
function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
}

// Add product to wishlist
function addToWishlist(product) {
    // Check if product already exists in wishlist
    const existingItem = wishlist.find(item => item.id === product.id);

    if (existingItem) {
        showNotification('تمت إضافة هذا المنتج إلى المفضلة بالفعل', 'info');
        return false;
    }

    wishlist.push({
        id: product.id,
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice || '',
        image: product.image,
        discount: product.discount || ''
    });

    saveWishlist();
    showNotification(`${product.name} تمت الإضافة إلى المفضلة!`, 'success');
    return true;
}

// Remove from wishlist
function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
}

// Check if product is in wishlist
function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
}

// Toggle wishlist status
function toggleWishlist(product) {
    if (isInWishlist(product.id)) {
        removeFromWishlist(product.id);
        showNotification(`${product.name} تمت الإزالة من المفضلة`, 'info');
        return false;
    } else {
        addToWishlist(product);
        return true;
    }
}

// Update wishlist badge on page load
updateWishlistBadge();

// Handle heart/wishlist buttons on product cards
document.addEventListener('DOMContentLoaded', () => {
    // Add event listeners to all heart icons in product cards
    const heartIcons = document.querySelectorAll('.product-card .card-actions i.fa-heart, .card-icons .icon-item i.fa-heart');
    
    heartIcons.forEach(heartIcon => {
        const parentElement = heartIcon.closest('.icon-item') || heartIcon.parentElement;
        
        // Skip if it's the header heart icon
        if (heartIcon.closest('.header-icons')) {
            return;
        }
        
        // Make it clickable
        if (parentElement) {
            parentElement.style.cursor = 'pointer';
            
            parentElement.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                // Get product card
                const card = this.closest('.product-card');
                if (!card) return;
                
                // Extract product info
                const productName = card.querySelector('.card-title')?.textContent || 'منتج';
                const productImage = card.querySelector('.card-image img')?.src || '';
                const priceElement = card.querySelector('.price');
                
                let productPrice = 'غير محدد';
                let oldPrice = '';
                let discount = '';
                
                if (priceElement) {
                    const newPriceElement = priceElement.querySelector('.new-price');
                    const oldPriceElement = priceElement.querySelector('.old-price');
                    const discountBadge = card.querySelector('.discount-badge');
                    
                    if (newPriceElement) {
                        productPrice = newPriceElement.textContent.replace('تومان', '').trim(); // Keep 'تومان' removal if currency symbol is used in HTML, but better to handle currency generically. Assuming HTML updated to Arabic/English currency or just numbers.
                    }
                    
                    if (oldPriceElement) {
                        oldPrice = oldPriceElement.textContent.replace('تومان', '').trim();
                    }
                    
                    if (discountBadge) {
                        discount = discountBadge.textContent.trim();
                    }
                }
                
                // Create product object
                const product = {
                    id: productName.replace(/\s+/g, '-').toLowerCase() + '-' + Date.now(),
                    name: productName,
                    price: productPrice,
                    oldPrice: oldPrice,
                    image: productImage,
                    discount: discount
                };
                
                // Toggle wishlist
                const added = toggleWishlist(product);
                
                // Visual feedback
                if (added) {
                    heartIcon.style.color = '#e91e63';
                    heartIcon.classList.remove('far');
                    heartIcon.classList.add('fas');
                } else {
                    heartIcon.style.color = '';
                    heartIcon.classList.remove('fas');
                    heartIcon.classList.add('far');
                }
            });
        }
    });
    
    // Update heart icons based on current wishlist
    updateHeartIcons();
});

// Update heart icons to show filled/unfilled based on wishlist
function updateHeartIcons() {
    document.querySelectorAll('.product-card').forEach(card => {
        const heartIcon = card.querySelector('.card-actions i.fa-heart, .card-icons .icon-item i.fa-heart');
        if (!heartIcon) return;
        
        const productName = card.querySelector('.card-title')?.textContent || '';
        const productId = productName.replace(/\s+/g, '-').toLowerCase();
        
        // Check if any wishlist item matches this product name
        const inWishlist = wishlist.some(item => item.name === productName);
        
        if (inWishlist) {
            heartIcon.style.color = '#e91e63';
            heartIcon.classList.remove('far');
            heartIcon.classList.add('fas');
        } else {
            heartIcon.style.color = '';
            heartIcon.classList.remove('fas');
            heartIcon.classList.add('far');
        }
    });

    // For dynamically added hearts on product-item
    document.querySelectorAll('.product-item').forEach(item => {
        const btn = item.querySelector('.wishlist-heart i');
        if (!btn) return;
        const productName = item.querySelector('.product-name')?.textContent || '';
        const inWishlist = wishlist.some(w => w.name === productName);
        if (inWishlist) {
            btn.classList.remove('far');
            btn.classList.add('fas');
            btn.style.color = '#e91e63';
        } else {
            btn.classList.remove('fas');
            btn.classList.add('far');
            btn.style.color = '';
        }
    });
}

document.querySelectorAll('.card-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        // Guide users to product sections instead of adding placeholder items
        const target = document.getElementById('modern-art');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.location.href = 'index.html#modern-art';
        }
        // Button feedback
        e.target.textContent = 'اذهب إلى المنتجات ↓';
        e.target.style.background = '#4CAF50';
        e.target.style.color = 'white';
        setTimeout(() => {
            e.target.textContent = 'شراء';
            e.target.style.background = 'white';
            e.target.style.color = '#654321';
        }, 1200);
    });
});

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// Add parallax effect to autumn leaves
document.addEventListener('mousemove', (e) => {
    const leaves = document.querySelectorAll('.main-slider::after, .product-card::after');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    leaves.forEach((leaf, index) => {
        const speed = (index + 1) * 0.05;
        const x = mouseX * 50 * speed;
        const y = mouseY * 50 * speed;
        
        if (leaf.style) {
            leaf.style.transform = `translate(${x}px, ${y}px)`;
        }
    });
});

// Product Section Horizontal Scroll Navigation
document.addEventListener('DOMContentLoaded', () => {
    // Get all navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            const scrollContainer = document.getElementById(sectionId);
            const scrollAmount = 300; // Amount to scroll in pixels
            
            if (this.classList.contains('next-btn')) {
                // Scroll left (next items)
                scrollContainer.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            } else if (this.classList.contains('prev-btn')) {
                // Scroll right (previous items)
                scrollContainer.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add product click animation
    const productItems = document.querySelectorAll('.product-item');
    
    productItems.forEach(item => {
        item.addEventListener('click', function(e) {
            const clickY = e.clientY;
            const itemRect = this.getBoundingClientRect();
            const isBottomArea = clickY > itemRect.bottom - 60;
            
            // Check if clicking on "add to cart" area (bottom 60px)
            if (isBottomArea) {
            // Add to cart clicked
            e.preventDefault();
            addToCart(this);
        } else {
            // Navigate to product detail page
            e.preventDefault();
            const productName = this.querySelector('.product-name').textContent;
            const productImage = this.querySelector('.product-image img').src;
            const productPrice = this.querySelector('.current-price').textContent;
            
            // Store product data
            localStorage.setItem('selectedProductName', productName);
            localStorage.setItem('selectedProductImage', productImage);
            localStorage.setItem('selectedProductPrice', productPrice);
            
            // Navigate to product page
            window.location.href = `product.html?name=${encodeURIComponent(productName)}&image=${encodeURIComponent(productImage)}&price=${encodeURIComponent(productPrice)}`;
        }
    });
});

// Observe products for lazy loading animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

productItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    observer.observe(item);
});

// Inject wishlist heart buttons into product items (if not already present)
document.querySelectorAll('.product-item').forEach(item => {
    const imageBox = item.querySelector('.product-image');
    if (!imageBox) return;

    if (!imageBox.querySelector('.wishlist-heart')) {
        const heartBtn = document.createElement('button');
        heartBtn.className = 'wishlist-heart';
        heartBtn.innerHTML = '<i class="far fa-heart"></i>';
        heartBtn.type = 'button';
        heartBtn.title = 'أضف إلى المفضلة';
        imageBox.style.position = imageBox.style.position || 'relative';
        imageBox.appendChild(heartBtn);

        // Initialize filled state based on existing wishlist
        const name = item.querySelector('.product-name')?.textContent || '';
        const inWL = wishlist.some(w => w.name === name);
        if (inWL) {
            const icon = heartBtn.querySelector('i');
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.color = '#e91e63';
        }

        heartBtn.addEventListener('click', function(ev) {
            ev.stopPropagation();
            ev.preventDefault();

            const productName = item.querySelector('.product-name')?.textContent || 'منتج';
                const productImage = item.querySelector('.product-image img')?.src || '';
                const currentPriceEl = item.querySelector('.current-price');
                const oldPriceEl = item.querySelector('.old-price');
                const discountBadge = item.querySelector('.discount-badge');

                const productPrice = currentPriceEl ? currentPriceEl.textContent.trim() : 'نامشخص';
                const oldPrice = oldPriceEl ? oldPriceEl.textContent.trim() : '';
                const discount = discountBadge ? discountBadge.textContent.trim() : '';

                const product = {
                    id: productName.replace(/\s+/g, '-').toLowerCase(),
                    name: productName,
                    price: productPrice,
                    oldPrice: oldPrice,
                    image: productImage,
                    discount: discount
                };

                const added = toggleWishlist(product);

                const icon = heartBtn.querySelector('i');
                if (added) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    icon.style.color = '#e91e63';
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    icon.style.color = '';
                }
            });
        }
    });
});

// Add to cart function
function addToCart(productElement) {
    const productName = productElement.querySelector('.product-name').textContent;
    const productPrice = productElement.querySelector('.current-price').textContent;
    const productImage = productElement.querySelector('.product-image img').src;
    const discountBadge = productElement.querySelector('.discount-badge');
    const oldPriceElement = productElement.querySelector('.old-price');
    
    // Create unique ID based on product name
    const productId = productName.replace(/\s+/g, '-').toLowerCase();
    
    // Create product object
    const product = {
        id: productId,
        name: productName,
        price: productPrice,
        priceNumber: parseInt(toEnglishDigits(productPrice).replace(/\D/g, '')) || 0,
        oldPrice: oldPriceElement ? oldPriceElement.textContent : '',
        image: productImage,
        discount: discountBadge ? discountBadge.textContent : '',
        quantity: 1
    };
    
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }
    
    saveCart();
    
    // Add animation effect
    const badge = document.querySelector('.badge');
    badge.style.transform = 'scale(1.5)';
    badge.style.background = '#4CAF50';
    
    setTimeout(() => {
        badge.style.transform = 'scale(1)';
        badge.style.background = '#ff4444';
    }, 300);
    
    // Show notification
    showNotification(`${productName} تمت الإضافة إلى سلة التسوق!`);
    
    console.log('تمت إضافة المنتج إلى السلة:', productName, productPrice);
}

// Notification function (global)
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Map type to styles
    let bg = '#4CAF50', icon = 'fa-check-circle';
    if (type === 'error') { bg = '#f44336'; icon = 'fa-exclamation-circle'; }
    if (type === 'info') { bg = '#2196F3'; icon = 'fa-info-circle'; }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%) translateY(-100px);
        background: ${bg};
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        font-weight: 600;
        font-size: 14px;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        opacity: 0;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(-50%) translateY(0)';
        notification.style.opacity = '1';
    });
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(-100px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2500);
}

// Auto-scroll feature for product sections (optional)
let autoScrollIntervals = [];

function startAutoScroll(sectionId) {
    const scrollContainer = document.getElementById(sectionId);
    if (!scrollContainer) return;
    
    const interval = setInterval(() => {
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
        const currentScroll = Math.abs(scrollContainer.scrollLeft);
        
        if (currentScroll >= maxScroll - 10) {
            scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            scrollContainer.scrollBy({ left: -1, behavior: 'auto' });
        }
    }, 30);
    
    autoScrollIntervals.push(interval);
    
    // Pause on hover
    scrollContainer.addEventListener('mouseenter', () => {
        clearInterval(interval);
    });
    
    scrollContainer.addEventListener('mouseleave', () => {
        startAutoScroll(sectionId);
    });
}

// Uncomment to enable auto-scroll for all sections
// setTimeout(() => {
//     ['modern-art', 'special', 'dining', 'bedroom', 'chandelier', 'bestsellers', 'sofa-bed', 'shoe-rack', 'bookshelf'].forEach(id => {
//         startAutoScroll(id);
//     });
// }, 2000);

// Mega Menu functionality for mobile
document.addEventListener('DOMContentLoaded', () => {
    const hasDropdown = document.querySelector('.has-dropdown');
    const megaMenu = document.querySelector('.mega-menu');
    
    if (hasDropdown && megaMenu) {
        // For mobile: toggle menu on click
        if (window.innerWidth <= 768) {
            const dropdownLink = hasDropdown.querySelector('.nav-link');
            
            dropdownLink.addEventListener('click', function(e) {
                e.preventDefault();
                hasDropdown.classList.toggle('active');
                
                if (hasDropdown.classList.contains('active')) {
                    megaMenu.style.opacity = '1';
                    megaMenu.style.visibility = 'visible';
                } else {
                    megaMenu.style.opacity = '0';
                    megaMenu.style.visibility = 'hidden';
                }
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!hasDropdown.contains(e.target)) {
                    hasDropdown.classList.remove('active');
                    megaMenu.style.opacity = '0';
                    megaMenu.style.visibility = 'hidden';
                }
            });
        }
    }
    
    // Smooth scroll for category links
    const categoryLinks = document.querySelectorAll('.subcategory-list a');
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's a hash link on the same page
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Close mega menu
                    if (hasDropdown) {
                        hasDropdown.classList.remove('active');
                        if (megaMenu) {
                            megaMenu.style.opacity = '0';
                            megaMenu.style.visibility = 'hidden';
                        }
                    }
                    
                    // Smooth scroll to target
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// User Authentication System
const UserAuth = {
    // Register new user
    register: function(userData) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Check if user already exists
        if (users.find(u => u.mobile === userData.mobile)) {
            return { success: false, message: 'رقم الجوال هذا مسجل بالفعل' };
        }
        
        if (users.find(u => u.email === userData.email)) {
            return { success: false, message: 'هذا البريد الإلكتروني مسجل بالفعل' };
        }
        
        // Add user
        users.push({
            ...userData,
            id: Date.now(),
            createdAt: new Date().toISOString()
        });
        
        localStorage.setItem('users', JSON.stringify(users));
        return { success: true, message: 'تم التسجيل بنجاح!' };
    },
    
    // Login user
    login: function(mobile, password) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.mobile === mobile && u.password === password);
        
        if (user) {
            // Create session
            const session = {
                userId: user.id,
                mobile: user.mobile,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                loginTime: new Date().toISOString()
            };
            localStorage.setItem('currentUser', JSON.stringify(session));
            return { success: true, user: session };
        }
        
        return { success: false, message: 'رقم الجوال أو كلمة المرور غير صحيحة' };
    },
    
    // Logout user
    logout: function() {
        localStorage.removeItem('currentUser');
    },
    
    // Get current user
    getCurrentUser: function() {
        return JSON.parse(localStorage.getItem('currentUser'));
    },
    
    // Check if user is logged in
    isLoggedIn: function() {
        return localStorage.getItem('currentUser') !== null;
    },
    
    // Get user by ID
    getUserById: function(userId) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        return users.find(u => u.id === userId);
    }
};

// Registration Form Functionality
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    
    if (!registerForm) return;

    // Toggle password visibility
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Password strength checker
    const passwordInput = document.getElementById('password');
    const strengthIndicator = document.querySelector('.password-strength');
    const reqLength = document.getElementById('req-length');
    const reqUppercase = document.getElementById('req-uppercase');
    const reqLowercase = document.getElementById('req-lowercase');
    const reqNumber = document.getElementById('req-number');

    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            
            // Check requirements
            const hasLength = password.length >= 8;
            const hasUppercase = /[A-Z]/.test(password);
            const hasLowercase = /[a-z]/.test(password);
            const hasNumber = /[0-9]/.test(password);
            
            // Update requirement indicators
            if (reqLength) {
                reqLength.classList.toggle('valid', hasLength);
            }
            if (reqUppercase) {
                reqUppercase.classList.toggle('valid', hasUppercase);
            }
            if (reqLowercase) {
                reqLowercase.classList.toggle('valid', hasLowercase);
            }
            if (reqNumber) {
                reqNumber.classList.toggle('valid', hasNumber);
            }
            
            // Calculate strength
            if (hasLength) strength++;
            if (hasUppercase) strength++;
            if (hasLowercase) strength++;
            if (hasNumber) strength++;
            
            // Update strength indicator
            if (strengthIndicator) {
                strengthIndicator.classList.remove('weak', 'medium', 'strong');
                
                if (password.length === 0) {
                    strengthIndicator.style.display = 'none';
                } else if (strength <= 2) {
                    strengthIndicator.classList.add('weak');
                    strengthIndicator.textContent = 'ضعيف';
                } else if (strength === 3) {
                    strengthIndicator.classList.add('medium');
                    strengthIndicator.textContent = 'متوسط';
                } else {
                    strengthIndicator.classList.add('strong');
                    strengthIndicator.textContent = 'قوي';
                }
            }
        });
    }

    // Password confirmation validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput && passwordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            if (this.value && this.value !== passwordInput.value) {
                this.setCustomValidity('كلمات المرور غير متطابقة');
            } else {
                this.setCustomValidity('');
            }
        });
        
        passwordInput.addEventListener('input', function() {
            if (confirmPasswordInput.value) {
                if (confirmPasswordInput.value !== this.value) {
                    confirmPasswordInput.setCustomValidity('كلمات المرور غير متطابقة');
                } else {
                    confirmPasswordInput.setCustomValidity('');
                }
            }
        });
    }

    // Mobile number validation
    const mobileInput = document.getElementById('mobile');
    if (mobileInput) {
        mobileInput.addEventListener('input', function() {
            // Allow only numbers
            this.value = this.value.replace(/[^0-9]/g, '');
            
            // Limit to 11 digits
            if (this.value.length > 11) {
                this.value = this.value.slice(0, 11);
            }
            
            // Validate Iranian mobile format
            if (this.value.length === 11 && !this.value.startsWith('09')) {
                this.setCustomValidity('يجب أن يبدأ رقم الجوال بـ 09');
            } else if (this.value.length === 11) {
                this.setCustomValidity('');
            }
        });
    }

    // Postal code validation
    const postalCodeInput = document.getElementById('postalCode');
    if (postalCodeInput) {
        postalCodeInput.addEventListener('input', function() {
            // Allow only numbers
            this.value = this.value.replace(/[^0-9]/g, '');
            
            // Limit to 10 digits
            if (this.value.length > 10) {
                this.value = this.value.slice(0, 10);
            }
        });
    }

    // Form submission
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Check if all required fields are filled
        const requiredFields = this.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value || !field.checkValidity()) {
                isValid = false;
                field.classList.add('invalid');
            } else {
                field.classList.remove('invalid');
            }
        });
        
        if (!isValid) {
            // Show error notification
            showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
            return;
        }
        
        // Check password strength
        const password = passwordInput.value;
        const hasLength = password.length >= 8;
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        
        if (!hasLength || !hasUppercase || !hasLowercase || !hasNumber) {
            showNotification('يجب أن تستوفي كلمة المرور الشروط المحددة', 'error');
            return;
        }
        
        // Check password confirmation
        if (passwordInput.value !== confirmPasswordInput.value) {
            showNotification('كلمات المرور غير متطابقة', 'error');
            return;
        }
        
        // Collect form data
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            mobile: document.getElementById('mobile').value,
            email: document.getElementById('email').value,
            province: document.getElementById('province').value,
            city: document.getElementById('city').value,
            postalCode: document.getElementById('postalCode').value,
            address: document.getElementById('address').value,
            password: passwordInput.value
        };
        
        // Register user using UserAuth system
        const result = UserAuth.register(formData);
        
        if (result.success) {
            // Show success message
            showNotification(result.message, 'success');
            
            // Redirect to login page after 2 seconds
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            // Show error message
            showNotification(result.message, 'error');
        }
    });

    // Show notification function
    function showNotification(message, type = 'success') {
        // Remove existing notifications
        const existingNotif = document.querySelector('.notification');
        if (existingNotif) {
            existingNotif.remove();
        }
        
        // Determine icon and color based on type
        let icon, bgColor;
        if (type === 'success') {
            icon = 'fa-check-circle';
            bgColor = '#4CAF50';
        } else if (type === 'error') {
            icon = 'fa-exclamation-circle';
            bgColor = '#f44336';
        } else if (type === 'info') {
            icon = 'fa-info-circle';
            bgColor = '#2196F3';
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: ${bgColor};
            color: white;
            padding: 15px 30px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 999999;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 14px;
            font-weight: 600;
            animation: slideDown 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideUp 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
});

// Update Header with User Info
document.addEventListener('DOMContentLoaded', () => {
    const userMenu = document.querySelector('.user-menu');
    
    if (userMenu) {
        // Check if user is logged in
        if (UserAuth.isLoggedIn()) {
            const currentUser = UserAuth.getCurrentUser();
            const userNameSpan = userMenu.querySelector('span');
            
            if (userNameSpan) {
                userNameSpan.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
            }
            
            // Update dropdown menu
            const userDropdown = userMenu.querySelector('.user-dropdown');
            if (userDropdown) {
                userDropdown.innerHTML = `
                    <a href="dashboard.html" class="dropdown-item">
                        <i class="fas fa-user-circle"></i>
                        حسابي
                    </a>
                    <a href="cart.html" class="dropdown-item">
                        <i class="fas fa-shopping-cart"></i>
                        سلة التسوق
                    </a>
                    <a href="#" class="dropdown-item" id="logoutFromHeader">
                        <i class="fas fa-sign-out-alt"></i>
                        خروج
                    </a>
                `;
                
                // Add logout functionality
                document.getElementById('logoutFromHeader').addEventListener('click', function(e) {
                    e.preventDefault();
                    if (confirm('هل أنت متأكد أنك تريد تسجيل الخروج؟')) {
                        UserAuth.logout();
                        window.location.href = 'index.html';
                    }
                });
            }
        }
        
        // Toggle dropdown on click
        userMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userMenu.contains(e.target)) {
                userMenu.classList.remove('active');
            }
        });
        
        // Prevent dropdown from closing when clicking inside
        const userDropdown = userMenu.querySelector('.user-dropdown');
        if (userDropdown) {
            userDropdown.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        }
    }
});

