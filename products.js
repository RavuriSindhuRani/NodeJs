var products = [
    {
        productId:1,
        productName:'one plus watch2',
        productPrice:15000,
        productMode:'digital',
        productImage:'https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w:450/one-plus/494352697/0/xK2K-00vDh-pB2O-CPJATX-OnePlus-Watch-2-494352697-i-1-1200Wx1200H.jpeg'
    },
    {
        productId:2,
        productName:'fossil',
        productPrice:20000,
        productMode:'analog',
        productImage:'https://m.media-amazon.com/images/I/61gaCWydDSL._SX522_.jpg'
    },
    {
        productId:3,
        productName:'police watch',
        productPrice:19000,
        productMode: 'automatic',
        productImage:'https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dwa2aa52aa/images/Helios/Catalog/PLPEWGE1601803_1.jpg?sw=600&sh=600'
        
    },
    {
        productId:4,
        productName:'fastrack watch',
        productPrice:18000,
        productMode:'digital',
        productImage:'https://m.media-amazon.com/images/I/71BMeCVMZOL._SX522_.jpg'

    }
]

function getproducts(){
    return products;
}

module.exports = {getproducts};