const productList=[
   
  {
    "productId": "P001",
    "productName": "Wireless Headphones",
    "productPrice": 2999,
    "productImage": "https://example.com/images/headphones.jpg"
  },
  {
    "productId": "P002",
    "productName": "Smart Watch",
    "productPrice": 4999,
    "productImage": "https://example.com/images/smartwatch.jpg"
  },
  {
    "productId": "P003",
    "productName": "Bluetooth Speaker",
    "productPrice": 1999,
    "productImage": "https://example.com/images/speaker.jpg"
  }
]
function getproducts(){
    return productList;
}
exports.get=getproducts;