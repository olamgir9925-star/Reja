console.log("browser ishga tushdi")

function itemTemplate(item) {
    return ` <li
              class="list-group-item list-group-item-info d-flex align-items-center justify-content-between"
              >
              <span class="item-text">${item.reja}</span>
              <div>
                <button data-id="${item._id}" 
                    class="edit-me btn btn-secondary btn-sm mr-1">
                    Ozgartirish
                </button>
              <button data-id="${item._id}"  class="delete-me btn btn-danger btn-sm">Ochirish</button>
              </div>
            </li>`;
}

let createField = document.getElementById("create-field");

document
.getElementById("create-form")
.addEventListener("submit", function (e) {
    e.preventDefault();
    
    axios
    .post("/create-item", { reja: createField.value })
    .then((response) => {
        document.getElementById("item-list")
        .insertAdjacentHTML("beforeend", itemTemplate(response.data))
        createField.value = "";
        createField.focus();
    })
    .catch((err) => {
        console.log("Iltimos yana urining");
    });
});

document.addEventListener("click", function (e) {
    // delete operations
    if(e.target.classList.contains("delete-me")) {
        if (confirm("Aniq uchirmoqchimisz")) {
             axios
             .post("/delete-item", {id: e.target.getAttribute("data-id")})
             .then((respose) => {
                console.log(respose.data);
                e.target.parentElement.parentElement.remove();
             })
             .catch((err) => {
               console.log("Iltimos yana urining") 
             });
        }
            
    }
     
  // edit operation
  // yangi qiymat kiritish 57-dan 61gacha  
  // 63dan 68gacha agar yangi qiymat bulsa 
  // idet-item API ga kelib keyin databasedan malumotni uzgartiryabdi app.js 45dan 52gacha 
  // keyin uni responseda qabul qilib olaiz 71dan 76gacha
     if (e.target.classList.contains("edit-me")) {
      let userInput = prompt( 
        "Uzgartirish kiriting",
         e.target.parentElement.parentElement.querySelector(".item-text").innerHTML  // bu etarget uzgartishni bosganimizda bizda boshlangich qiymatni kursatib beradi paren elementdan item-textni olib beradi
    );
      if(userInput){  // agar yangi qiymat bulsa 
        axios //Backend API ga post qilish 
        .post("/edit-item", { //step1 axios orqali post qilyabmiz va
            id: e.target.getAttribute("data-id"),
            new_input: userInput,
        })
        .then(response => { // step5 va bu yerda qabul qilb olyabmz
           console.log(response.data);
           e.target.parentElement.parentElement.querySelector( // uzgargan qiymatni bizga kursatish 
            " .item-text")
           .innerHTML = userInput; //uzgargan qiymatimiz shu yerda chiqadi
        })
        .catch(err => {
         console.log("Iltimos qaytaddan harakat qiling");
        })
      }
    }
});

document.getElementById("clean-all").addEventListener("click", function() {
    axios.post("/delete-all", { delete_all: true}).then(respose => {
        alert(respose.data.state);
        document.location.reload();

    });
});

// ptompt- popap uzgarish knopkasi bosilganda uni kiritadigan maxsus browser komanda