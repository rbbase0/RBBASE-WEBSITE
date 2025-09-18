async function loadProducts(){
  const res=await fetch('products.json');
  const products=await res.json();
  const panel=document.getElementById('admin-panel');
  panel.innerHTML=products.map((p,i)=>`<div><h3>${p.name}</h3><p>Stock: ${p.stock}</p><button onclick="editProduct(${i})">Edit</button></div>`).join('');
}
function editProduct(i){alert('Edit product '+i+' (future feature: update JSON)');}
window.onload=loadProducts;
