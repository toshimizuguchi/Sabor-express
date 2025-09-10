// Carrinho de compras
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Atualizar contador do carrinho
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Adicionar produto ao carrinho
function addToCart(id, name, price) {
    // Verificar se o produto já está no carrinho
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: parseFloat(price),
            quantity: 1
        });
    }
    
    // Salvar carrinho no localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Atualizar contador do carrinho
    updateCartCount();
    
    // Mostrar notificação
    showNotification(`${name} adicionado ao carrinho!`);
}

// Mostrar notificação
function showNotification(message) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Adicionar ao corpo do documento
    document.body.appendChild(notification);
    
    // Adicionar estilo à notificação
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = '#ff6b00';
    notification.style.color = '#fff';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '5px';
    notification.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.2)';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(20px)';
    notification.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    
    // Animar entrada
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Remover item do carrinho
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Se estiver na página do carrinho, atualizar a exibição
    if (window.location.pathname.includes('carrinho.html')) {
        renderCart();
    }
}

// Atualizar quantidade de um item no carrinho
function updateQuantity(id, quantity) {
    const item = cart.find(item => item.id === id);
    
    if (item) {
        item.quantity = parseInt(quantity);
        
        // Se a quantidade for 0 ou menos, remover o item
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        // Se estiver na página do carrinho, atualizar a exibição
        if (window.location.pathname.includes('carrinho.html')) {
            renderCart();
        }
    }
}

// Calcular total do carrinho
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Renderizar carrinho na página de carrinho
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    const emptyCart = document.getElementById('empty-cart');
    
    if (!cartContainer || !cartSummary || !emptyCart) return;
    
    // Verificar se o carrinho está vazio
    if (cart.length === 0) {
        cartContainer.style.display = 'none';
        cartSummary.style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }
    
    // Mostrar carrinho e esconder mensagem de vazio
    cartContainer.style.display = 'block';
    cartSummary.style.display = 'block';
    emptyCart.style.display = 'none';
    
    // Limpar conteúdo atual
    cartContainer.innerHTML = '';
    
    // Criar tabela
    const table = document.createElement('table');
    table.className = 'cart-table';
    
    // Cabeçalho da tabela
    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th>Produto</th>
            <th>Preço</th>
            <th>Quantidade</th>
            <th>Subtotal</th>
            <th>Ações</th>
        </tr>
    `;
    table.appendChild(thead);
    
    // Corpo da tabela
    const tbody = document.createElement('tbody');
    
    // Adicionar itens do carrinho
    cart.forEach(item => {
        const tr = document.createElement('tr');
        
        const subtotal = item.price * item.quantity;
        
        tr.innerHTML = `
            <td>
                <div class="cart-product">
                    <img src="https://via.placeholder.com/80" alt="${item.name}">
                    <div class="cart-product-info">
                        <h3>${item.name}</h3>
                    </div>
                </div>
            </td>
            <td>R$ ${item.price.toFixed(2)}</td>
            <td>
                <div class="cart-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
            </td>
            <td>R$ ${subtotal.toFixed(2)}</td>
            <td>
                <button class="remove-btn" data-id="${item.id}">Remover</button>
            </td>
        `;
        
        tbody.appendChild(tr);
    });
    
    table.appendChild(tbody);
    cartContainer.appendChild(table);
    
    // Atualizar resumo do carrinho
    const subtotal = calculateTotal();
    const shipping = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + shipping;
    
    const summaryContent = document.getElementById('summary-content');
    if (summaryContent) {
        summaryContent.innerHTML = `
            <div class="summary-item">
                <span>Subtotal</span>
                <span>R$ ${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span>Frete</span>
                <span>R$ ${shipping.toFixed(2)}</span>
            </div>
            <div class="summary-item summary-total">
                <span>Total</span>
                <span>R$ ${total.toFixed(2)}</span>
            </div>
        `;
    }
    
    // Adicionar event listeners para os botões
    const decreaseButtons = document.querySelectorAll('.quantity-btn.decrease');
    const increaseButtons = document.querySelectorAll('.quantity-btn.increase');
    const quantityInputs = document.querySelectorAll('.quantity-input');
    const removeButtons = document.querySelectorAll('.remove-btn');
    
    decreaseButtons.forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const item = cart.find(item => item.id === id);
            if (item && item.quantity > 1) {
                updateQuantity(id, item.quantity - 1);
            } else {
                removeFromCart(id);
            }
        });
    });
    
    increaseButtons.forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const item = cart.find(item => item.id === id);
            if (item) {
                updateQuantity(id, item.quantity + 1);
            }
        });
    });
    
    quantityInputs.forEach(input => {
        input.addEventListener('change', () => {
            const id = input.getAttribute('data-id');
            const value = parseInt(input.value);
            if (value > 0) {
                updateQuantity(id, value);
            } else {
                input.value = 1;
                updateQuantity(id, 1);
            }
        });
    });
    
    removeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            removeFromCart(id);
        });
    });
}

// Limpar carrinho
function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Se estiver na página do carrinho, atualizar a exibição
    if (window.location.pathname.includes('carrinho.html')) {
        renderCart();
    }
}

// Finalizar compra
function checkout() {
    // Redirecionar para a página de checkout
    window.location.href = 'checkout.html';
}

// Processar pedido
function processOrder(event) {
    event.preventDefault();
    
    // Validar formulário
    const form = document.getElementById('checkout-form');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Simular processamento de pedido
    const orderBtn = document.getElementById('order-btn');
    orderBtn.disabled = true;
    orderBtn.textContent = 'Processando...';
    
    setTimeout(() => {
        // Limpar carrinho
        clearCart();
        
        // Redirecionar para página de confirmação
        window.location.href = 'confirmacao.html';
    }, 2000);
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Atualizar contador do carrinho
    updateCartCount();
    
    // Adicionar event listeners para botões de adicionar ao carrinho
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const name = button.getAttribute('data-name');
            const price = button.getAttribute('data-price');
            addToCart(id, name, price);
        });
    });
    
    // Se estiver na página do carrinho, renderizar carrinho
    if (window.location.pathname.includes('carrinho.html')) {
        renderCart();
        
        // Adicionar event listener para o botão de finalizar compra
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', checkout);
        }
    }
    
    // Se estiver na página de checkout, adicionar event listener para o formulário
    if (window.location.pathname.includes('checkout.html')) {
        const checkoutForm = document.getElementById('checkout-form');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', processOrder);
        }
    }
});