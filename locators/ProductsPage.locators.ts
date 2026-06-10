export const ProductsPageLocators = {
    settingIcon: '#react-burger-menu-btn',
    logoutButton: '#logout_sidebar_link',
    abouLink: '#about_sidebar_link',
    requestDemoButton: "button:has-text('Request a Demo')",
    tryiFreeButton: "button:has-text('Try it Free')",
    productName: '.inventory_item_name',
    prodcutDescription: '.inventory_item_desc',
    productPrice: ".inventory_item_price",
    addToCartButtons: '[data-test^="add-to-cart"]',  // ✅ only once
    filterDropdown: ".product_sort_container",
    filternameAtoZ: "az",
    filternameZtoA: "za",
    filterPriceLowToHigh: "lohi",
    filterPriceHighToLow: "hilo",
    cartLink: '.shopping_cart_link',
    cartBadge: '.shopping_cart_badge',
}