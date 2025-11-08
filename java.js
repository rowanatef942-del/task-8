
const products = [
  { name: "iPhone 14", brand: "Apple", category: "Mobile", price: 37000, inStock: true, rating: 4.8 },
  { name: "Galaxy S24", brand: "Samsung", category: "Mobile", price: 33000, inStock: false, rating: 4.6 },
  { name: "MacBook Air", brand: "Apple", category: "Laptop", price: 52000, inStock: true, rating: 4.9 },
  { name: "HP Pavilion", brand: "HP", category: "Laptop", price: 27000, inStock: true, rating: 4.3 },
  { name: "Dell XPS", brand: "Dell", category: "Laptop", price: 45000, inStock: false, rating: 4.5 },
  { name: "AirPods Pro", brand: "Apple", category: "Accessories", price: 8000, inStock: true, rating: 4.7 },
  { name: "Galaxy Buds", brand: "Samsung", category: "Accessories", price: 6000, inStock: true, rating: 4.4 },
  { name: "Apple Watch", brand: "Apple", category: "Smart Watch", price: 18000, inStock: false, rating: 4.8 },
  { name: "Fitbit Charge 6", brand: "Fitbit", category: "Smart Watch", price: 9000, inStock: true, rating: 4.2 },
];




function analyzeProducts(products) {

  //  فلترة اللابتوبات اللي تقييمها أعلى من 4.5
  const laptops = products.filter(product => product.category === "Laptop" && product.rating > 4.5);
  console.log(" لابتوبات بتقييم عالي:", laptops);



  //  منتجات Apple المتوفرة فقط
  const availableApple = products.filter(product => product.brand === "Apple" && product.inStock);
  console.log(" منتجات Apple المتوفرة:", availableApple);



  //  المنتجات اللي سعرها أقل من 10000 ومتوفرة
  const cheapAvailable = products.filter(product => product.price < 10000 && product.inStock);
  console.log("منتجات أقل من 10000 ومتوفرة:", cheapAvailable);



  // حساب إجمالي أسعار المنتجات المتوفرة
  const totalAvailablePrice = products.filter(product => product.inStock);
    products.reduce((sum, product) => sum + product.price, 0);
  console.log(" إجمالي سعر المنتجات المتوفرة:", totalAvailablePrice);



  //  المنتج الأعلى تقييمًا باستخدام reduce
 
const topRating = products.reduce((max, product) => {
  if (product.rating > max.rating) {
    return product;
  } else {
    return max;
  }
});




  //  استخدام map لعرض أسماء المنتجات المتوفرة
  const availableNames = products.filter(product => product.inStock);
    products.map(product => product.name);
  console.log(" أسماء المنتجات المتوفرة:", availableNames);
}



analyzeProducts(products);