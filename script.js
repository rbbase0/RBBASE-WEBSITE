async function loadProducts(){
  const res = await fetch('products.json');
  const products = await res.json();
  const container = document.getElementById('products');
  container.innerHTML = '';
  products.forEach(p=>{
    const div=document.createElement('div');
    div.className='product';
    div.innerHTML=`<img src="${p.image}"><h3>${p.name}</h3>${p.price?`<p>$${p.price} AUD</p>`:''}<p>Stock: ${p.stock}</p>${p.stock>0?'<button>Buy Now</button>':'<p style="color:red;">Out of Stock</p>'}`;
    container.appendChild(div);
  });
}
function estimateShipping(){
  const base=3059;const input=document.getElementById('postcode').value;
  let result='Enter valid postcode';
  if(input){const diff=Math.abs(parseInt(input)-base);let price=10;if(diff>50)price=20;if(diff>200)price=35;result=`Estimated Shipping: $${price} AUD (AU only)`;}
  document.getElementById('shipping-result').innerText=result;
}
window.onload=()=>{if(document.getElementById('products'))loadProducts();}
