import { products, reviews } from '../data/products.js'
const productElement = document.querySelector('.product-container')
const reviewsList = document.querySelector('.reviews-list')
const noReviewsMessage = document.querySelector('#no-reviews-msg')

const params = new URLSearchParams(window.location.search)
const id = Number(params.get('id'))

export function renderProductDetails() {
    const product = products.find((item) => item.id === id)

    if (!product) {
        productElement.innerHTML = `
            <div class='not-found'>
                <h2>Product not found</h2>
                <a href='products.html'>Back to products</a>
            </div>
        `
        
        const reviewsSection = document.getElementById('reviews-section');
        if (reviewsSection) reviewsSection.hidden = true;
        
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

    const productReviews = reviews.filter((item) => item.productId === product.id)
    const totalReviews = productReviews.length 
    const averageRating = totalReviews > 0 ? productReviews.reduce((acc, item) => acc + item.rating,0) / totalReviews  : 0

    const productRating = document.createElement('a')
    productRating.href = '#reviews-section'
    productRating.classList.add('product-rating')
    const productRatingStars = document.createElement('span')
    productRatingStars.classList.add('product-rating-stars')

    renderRatingStars(Math.round(averageRating), productRatingStars)

    const productRatingCount = document.createElement('span')
    productRatingCount.textContent = totalReviews > 0 ? `(${averageRating.toFixed(1)} from ${totalReviews} ${totalReviews === 1 ? 'review' : 'reviews'})` : '(No reviews yet)'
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

export function renderProductReviews() {
    reviewsList.innerHTML = ''

    const productReviews = reviews.filter((item) => item.productId === id)

    if(productReviews.length === 0) {
        noReviewsMessage.hidden = false
        return 
    }

    noReviewsMessage.hidden = true

    productReviews.forEach((review) => {
        const reviewItem = document.createElement('li')
        reviewItem.classList.add('review-item')

        const reviewHeader = document.createElement('div')
        reviewHeader.classList.add('review-header')

        const reviewAuthorInfo = document.createElement('div')
        reviewAuthorInfo.classList.add('review-author-info')

        const reviewAuthor = document.createElement('span')
        reviewAuthor.textContent = review.author
        reviewAuthor.classList.add('review-author')

        const reviewDate = document.createElement('time')
        reviewDate.textContent = formatRelativeDate(review.date)
        reviewDate.dateTime = review.date
        reviewDate.classList.add('review-date')

        reviewAuthorInfo.append(reviewAuthor, reviewDate)

        const reviewStars = document.createElement('div')
        reviewStars.classList.add('review-stars')

        renderRatingStars(review.rating, reviewStars)

        reviewHeader.append(reviewAuthorInfo, reviewStars)

        const reviewComment = document.createElement('p')
        reviewComment.textContent = review.comment 
        reviewComment.classList.add('review-comment')

        reviewItem.append(reviewHeader, reviewComment)

        reviewsList.appendChild(reviewItem)
    })

}

function renderRatingStars(rating,container) {
    container.innerHTML = '';
    container.ariaLabel = `Rating ${rating} out of 5`;

    Array.from({length: 5}, (_, index) => {
        const starIcon = document.createElement('i')
        const starClass = index < rating ? 'fa-solid' : 'fa-regular'
        starIcon.classList.add(starClass, 'fa-star')
        starIcon.ariaHidden = 'true'
        container.appendChild(starIcon)
    })
}

function formatRelativeDate(dateString) {
    const date = new Date(dateString)
    const now = new Date()

    const diffInSeconds = Math.floor((date - now) / 1000)

    if(Math.abs(diffInSeconds) < 60) {
        return 'Just now'
    }

    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

    const intervals = [
        { unit: 'year', seconds: 31536000 },
        { unit: 'month', seconds: 2592000 },
        { unit: 'week', seconds: 604800 },
        { unit: 'day', seconds: 86400 },
        { unit: 'hour', seconds: 3600 },
        { unit: 'minute', seconds: 60 }
    ];

    for (const interval of intervals) {
        const count = Math.trunc(diffInSeconds / interval.seconds);
        if (Math.abs(count) >= 1) {
            return rtf.format(count, interval.unit);
        }
    }
}