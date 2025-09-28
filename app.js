let iconCart = document.querySelector('.icon-cart');
let closeCart = document.querySelector('.close');
let body = document.querySelector('body');
let listProductHTML = document.querySelector('.listProduct');
let listCartHTML = document.querySelector('.listCart');
let iconCartSpan = document.querySelector('.icon-cart span');

let listProduct = [];
let carts = [];

iconCart.addEventListener('click',() => {
    body.classList.toggle('showCart')
})
closeCart.addEventListener('click',() => {
    body.classList.toggle('showCart')
})

const addDataToHTML = () => {
    listProductHTML.innerHTML = '';
    if (listProduct.length > 0){
        listProduct.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('item');
            newProduct.dataset.id = product.id;
            newProduct.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h2>${product.name}</h2>
    <div class="price">Rp ${product.price}</div>
    <button class="addCart">
        Add To Cart
    </button>
    `;
    listProductHTML.appendChild(newProduct);                    
        })
    }
}
listProductHTML.addEventListener('click', (Event) => {
    let positionClick = Event.target;
    if(positionClick.classList.contains('addCart')){
        let product_id = positionClick.parentElement.dataset.id;
        addToCart(product_id)
    }
})

const addToCart = (product_id) => {
        let positionThisProductInCart = carts.findIndex((value) => value.product_id == product_id);
        if(carts.length <= 0){
            carts = [{
                product_id: product_id,
                quantity: 1
            }]
        }else if (positionThisProductInCart < 0 ){ 
            carts.push({
                product_id: product_id,
                quantity: 1
            });
        }else{
            carts[positionThisProductInCart].quantity = carts[positionThisProductInCart] + 1; 
        }
        
        addCartToHTML()
        addCartToHTML = () => {
            listCartHTML.innerHTML = '';
            let totalQuantity = 0;
            if(carts.length > 0){
                carts.forEach(cart => {
                    totalQuantity = totalQuantity + cart.quantity;
                    let newCart = document.createElement('div');
                    newCart.classList.add('item');
                    let positionProduct = listProduct.findIndex((value) => value.id == cart.product_id);
                    let info = listProduct[positionProduct];
                    newCart.innerHTML = `
                    <div class="image">
                     ${info.image}"
                     </div>
                     <div class="name">
                     ${info.name}
                     </div>
                     <div class="totalPrice">
                    Rp${info.price * cart.quantity}
                    </div>
                    <div class="quantity">
                    <span class="minus"><</span>
                    <span>${cart.quantity}</span>
                    <span class="plus">></span>
                    </div>
                    `;
            listCartHTML.appendChild(newCart);
                })
            }
            iconCartSpan.innerText = totalQuantity;
        }
        iconCartSpan.innerText = totalQuantity;
}
const initApp = () => {

    fetch('product.json')
    .then(response => response.json())
    .then(data => {
        listProduct = data;
        addDataToHTML();
    })
}

initApp()