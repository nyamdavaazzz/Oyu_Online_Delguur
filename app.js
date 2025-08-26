// ======= Admin Login =======
const adminUserName = "admin";
const adminPassword = "1234";

function loginAdmin(){
  const user=document.getElementById("adminUser").value;
  const pass=document.getElementById("adminPass").value;
  const msg=document.getElementById("loginMsg");
  if(user===adminUserName && pass===adminPassword){
    document.getElementById("loginDiv").style.display="none";
    document.getElementById("adminDiv").style.display="block";
    renderAdminProducts();
  }else{
    msg.textContent="❌ Нэвтрэх нэр эсвэл нууц үг буруу!";
  }
}

// ======= Admin: Add Product =======
const addForm=document.getElementById("addProductForm");
if(addForm){
  addForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name=document.getElementById("productName").value;
    const price=document.getElementById("productPrice").value;
    const files=document.getElementById("productImages").files;
    let images=[], loaded=0;
    for(let i=0;i<files.length;i++){
      const reader=new FileReader();
      reader.onload=function(event){
        images.push(event.target.result);
        loaded++;
        if(loaded===files.length){
          fetch('/products', {
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({name, price:Number(price), images})
          })
          .then(res=>res.json())
          .then(data=>{
            alert(data.message);
            addForm.reset();
            renderAdminProducts();
            renderProducts();
          });
        }
      }
      reader.readAsDataURL(files[i]);
    }
  });
}

// ======= Render Products for User =======
const productList=document.getElementById("product-list");
function renderProducts(){
  if(!productList) return;
  fetch('/products')
    .then(res=>res.json())
    .then(products=>{
      productList.innerHTML="";
      products.forEach((p,index)=>{
        const div=document.createElement("div");
        div.className="product";
        let imgHtml=`<img src="${p.images[0]}" id="main-img-${index}">`;
        let thumbs=p.images.map(img=>`<img src="${img}" onclick="changeImage(${index},'${img}')">`).join("");
        div.innerHTML=`${imgHtml}<div class="thumbnails">${thumbs}</div><h3>${p.name}</h3><p>Үнэ: ${p.price}₮</p>`;
        productList.appendChild(div);
      });
    });
}

// ======= Render Products for Admin =======
const adminList=document.getElementById("admin-product-list");
function renderAdminProducts(){
  if(!adminList) return;
  fetch('/products')
    .then(res=>res.json())
    .then(products=>{
      adminList.innerHTML="";
      products.forEach((p,index)=>{
        const div=document.createElement("div");
        div.className="product";
        let imgHtml=`<img src="${p.images[0]}">`;
        div.innerHTML=`${imgHtml}<h3>${p.name}</h3><p>Үнэ: ${p.price}₮</p><button onclick="deleteProduct(${index})">Устгах</button>`;
        adminList.appendChild(div);
      });
    });
}

function deleteProduct(i){
  fetch('/products/'+i,{method:'DELETE'})
  .then(res=>res.json())
  .then(data=>{
    alert(data.message);
    renderAdminProducts();
    renderProducts();
  });
}

// ======= Initial render =======
renderProducts();
renderAdminProducts();
