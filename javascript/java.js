
function addToOrder(button) {
  const mealDiv = button.parentElement; // الوصول لعنصر الوجبة

  const image = mealDiv.querySelector("img").src;
  const name = mealDiv.querySelector("h3").textContent;
  const price = mealDiv.querySelector("p").textContent;

  // إعداد كائن الوجبة
  const meal = {
    name: name,
    price: price,
    image: image
  };

  // جلب الطلبات القديمة أو إنشاء مصفوفة جديدة
  let orderList = JSON.parse(localStorage.getItem("orderList")) || [];

  // إضافة الوجبة الجديدة
  orderList.push(meal);

  // حفظ القائمة الجديدة في localStorage
  localStorage.setItem("orderList", JSON.stringify(orderList));

  alert("تمت اضافة طلبك");
}






    const selectedMealsDiv = document.getElementById("selectmeals");
    const totalPriceEl = document.getElementById("totalPrice");

    function showOrders() {
      selectedMealsDiv.innerHTML = "";
      const meals = JSON.parse(localStorage.getItem("orderList")) || [];
      let total = 0;

      if (meals.length === 0) {
        selectedMealsDiv.innerHTML = "<p>لا توجد طلبات محفوظة.</p>";
        totalPriceEl.textContent = "المجموع: 0 ريال";
        return;
      }

      meals.forEach((meal, index) => {
        const mealBox = document.createElement("div");
       mealBox.className="order-item";
        mealBox.innerHTML = `
          <img src="${meal.image}" alt="${meal.name}">
          <h3>${meal.name}</h3>
          <p>${meal.price}</p>
          <button class="remove-btn" onclick="removeOrder(${index})">إزالة الطلب</button>
        `;
        selectedMealsDiv.appendChild(mealBox);

        const priceValue = parseFloat(meal.price.replace(/[^\d.]/g, ""));
        total += priceValue;
      });

      totalPriceEl.textContent = `المجموع: ${total} ريال`;
    }

    function removeOrder(index) {
      if (confirm("هل أنت متأكد من إزالة هذا الطلب؟")) {
        const meals = JSON.parse(localStorage.getItem("orderList")) || [];
        meals.splice(index, 1);
        localStorage.setItem("orderList", JSON.stringify(meals));
        showOrders();
      }
    }

    document.getElementById("clientForm").addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("address").value.trim();
      const meals = JSON.parse(localStorage.getItem("orderList")) || [];

      if (meals.length === 0) {
        alert("لا يمكنك إرسال الطلب بدون اختيار وجبات.");
        return;
      }

      const orderData = {
        name,
        phone,
        address,
        meals
      };

    console.log(orderData,"بيانات العميل والطلبات:");
      alert("تم إرسال الطلب بنجاح! شكراً لك يا " + name+ "  سنتواصل معك قريبا  ");

      localStorage.removeItem("orderList");
      e.target.reset();
     showOrders();
    });
    
    window.onload = showOrders;

document.addEventListener("DOMContentLoaded",function(){
const today=new Date().toISOString().split('T')[0];
      document.getElementById("data").setAttribute('min',today)});
      
    function reservetable(e){
      e.preventDefault();
      const name= document.getElementById("nametable").value.trim();

      
      const date=document.getElementById("data").value.trim();
            const time=document.getElementById("time").value.trim();

      
      const today=new Date().toISOString().split('T')[0];
      if(date<today){
        alert("اختر تاريخ صالح");
          return;
      }
      const inputDateTime=new Date(`${date}T${time}`);
      const now=new Date();
      if (inputDateTime < now){
        alert("لايمكن اختيار وقت قديم للحجز!");
        return;
      }

     // const time=document.getElementById("time").value.trim();
      const count=document.getElementById("guests").value.trim();
      const row=document.createElement("tr");
row.innerHTML=`<td>${name}</td>
<td>${date}</td>
<td>${time}</td>
<td>${count}</td>
<td><button onclick="removerow(this)" id="but_del_row">حذف</button> </td>
`;
const table=document.getElementById("table");
if(!document.getElementById("reservationTable")){
  table.innerHTML=`<h3 class="titel">تم تاكيد الحجز :</h3>
<table class="table_info" id="reservationTable">
<thead>
<tr>
<th>الاسم</th>
<th>التاريخ</th>
<th>الوقت</th>
<th>عدد الاشخاص</th>
<th>اجراء</th>
</tr>
</thead>
<tbody id="tbody">

</table>`;
}


document.getElementById("tbody").appendChild(row);

e.target.reset();
     alert("شكرا لك يا"+ name +"تم حجز طاولة في الوقت المحدد");
    
    }
    function removerow(button){
    const row=  button.parentElement.parentElement;
row.remove();

    }