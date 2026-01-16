const products = [
  {
    title: "Wireless Headphones",
    price: "$199",
    img: "./pics/Wireless Headphones.avif",
    desc: "Premium wireless headphones with noise cancellation and crystal clear sound."
  },
  {
    title: "Smart Watch",
    price: "$249",
    img: "./pics/Smart Watch.avif",
    desc: "Modern smart watch with fitness tracking, heart rate monitor and notifications."
  },
  {
    title: "Gaming Mouse",
    price: "$79",
    img: "./pics/Gaming Mouse.avif",
    desc: "High precision gaming mouse with customizable buttons and RGB lighting."
  }
];

let heading = document.getElementById ("h1");
heading.innerText = "Product Slider";


let CurrentIndex = 0 ;

const Img = document.getElementById("productImg");
const Title = document.getElementById("productTitle");
const Price = document.getElementById("productPrice");
const Desc = document.getElementById("productDesc");


const prev = document.getElementById("prev");
const next = document.getElementById("next");

function AllProduct(){
  Img.src = products[CurrentIndex].img;
  Title.innerText = products[CurrentIndex].title;
  Price.innerText = products[CurrentIndex].price;
  Desc.innerText = products[CurrentIndex].desc;

}

next.onclick = () => {
  CurrentIndex ++ ; 
   if (CurrentIndex === products.length){
    CurrentIndex = 0 ;
   }
   AllProduct()
   
};

prev.onclick = () => {
  CurrentIndex -- ; 
   if (CurrentIndex < 0){
     CurrentIndex = products.length - 1   
   }
   AllProduct()
}


AllProduct()
