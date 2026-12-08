import { products } from '../data/products.js'
const productElement = document.querySelector('.product-container')

export function renderProductDetails() {
    const params = new URLSearchParams(window.location.search)
    const id = Number(params.get('id'))

    const product = products.find((item) => item.id === id)

    if (!product) {
        productElement.innerHTML = `
            <div class='not-found'>
                <h2>Product not found</h2>
                <a href='products.html'>Back to products</a>
            </div>
        `
        return
    }

    const wrapper = document.createElement('div')
    wrapper.classList.add('product-item', 'product')
    wrapper.id = product.id

    const productImgContainer = document.createElement('div')
    productImgContainer.classList.add('product-img-container')

    const productImage = document.createElement('img')
    productImage.src = product.image
    productImgContainer.appendChild(productImage)

    const productInfo = document.createElement('div')
    productInfo.classList.add('product-info')

    const productCategory = document.createElement('span')
    productCategory.textContent = product.category
    productCategory.classList.add('product-category')

    const productName = document.createElement('h1')
    productName.textContent = product.name
    productName.classList.add('product-name')

    const productRating = document.createElement('a')
    productRating.href = '#reviews-section'
    productRating.classList.add('product-rating')
    const productRatingStars = document.createElement('span')
    productRatingStars.classList.add('product-rating-stars')

    Array.from({ length: 5 }, () => {
        const star = document.createElement('i')
        star.classList.add('fa-solid', 'fa-star')
        productRatingStars.appendChild(star)
    })

    const productRatingCount = document.createElement('span')
    productRatingCount.textContent = '(4.8 from 350 reviews)'
    productRatingCount.classList.add('product-rating-count')
    productRating.append(productRatingStars, productRatingCount)

    const productPrice = document.createElement('p')
    productPrice.textContent = `$${product.price.toFixed(2)}`
    productPrice.classList.add('product-price')

    const productColorInfo = document.createElement('p')
    productColorInfo.textContent = "Color:"
    productColorInfo.classList.add('product-color-info')

    const colorValue = document.createElement('span')
    colorValue.classList.add('color-value')

    const colorDot = document.createElement('span')
    colorDot.classList.add('color-dot')

    const colorText = document.createTextNode('Green')
    colorValue.append(colorDot, colorText)
    productColorInfo.appendChild(colorValue)

    const productQuantity = document.createElement('div')
    productQuantity.classList.add('product-quantity')

    const productQuantityLabel = document.createElement('p')
    productQuantityLabel.textContent = 'Quantity'
    productQuantityLabel.classList.add('product-option-label')

    const productQuantityControl = document.createElement('div')
    productQuantityControl.classList.add('product-quantity-control')
    productQuantityControl.innerHTML = `
        <button><i class="fa-solid fa-minus"></i></button>
        <input type="number" value="1" min="1" id="quantity" name="quantity">
        <button><i class="fa-solid fa-plus"></i></button>
    `
    productQuantity.append(productQuantityLabel, productQuantityControl)

    const productSizes = document.createElement('div')
    productSizes.classList.add('product-sizes')

    const productOptionLabel = document.createElement('p')
    productOptionLabel.textContent = 'Available Size'
    productOptionLabel.classList.add('product-option-label')

    const productSizeOptions = document.createElement('div')
    productSizeOptions.classList.add('product-size-options')
    product.sizes.forEach((size) => {
        const btnSize = document.createElement('button')
        btnSize.textContent = size
        btnSize.dataset.size = size
        btnSize.classList.add('size-btn', 'product-size')
        productSizeOptions.appendChild(btnSize)
    })

    productSizes.append(productOptionLabel, productSizeOptions)

    const productAddToCart = document.createElement('button')
    productAddToCart.textContent = 'Add to Cart'
    productAddToCart.classList.add('add-btn', 'product-add-to-cart')

    const productMeta = document.createElement('div')
    productMeta.classList.add('product-meta')

    productMeta.innerHTML = `
    <p class="product-sku">SKU: <span>GHTFT95245AAA</span></p>
    <p class="product-tags">Tags: <span>Men, Coat, Fashion</span></p>
    <div class="product-share">
        <span>Share: </span>
        <a href="#">
            <i class="fa-brands fa-facebook"></i>
        </a>
        <a href="#">
            <i class="fa-brands fa-twitter"></i>
        </a>
        <a href="#">
            <i class="fa-brands fa-instagram"></i>
        </a>
        <a href="#">
            <i class="fa-brands fa-linkedin"></i>
        </a>
    </div>
    `
    productInfo.append(productCategory, productName, productRating, productPrice, productColorInfo, productQuantity, productSizes, productAddToCart, productMeta)

    wrapper.append(productImgContainer, productInfo)
    productElement.appendChild(wrapper)
}