
let count=0;

const subtraction=document.getElementById(`subtract`);

const resetBtn=document.getElementById(`resert`);

const addition=document.getElementById(`add`);

const countDisplay=document.getElementById(`count`)





const changeBtn=document.getElementById(`change`)



changeBtn.addEventListener(`click`, function(){
    document.body.classList.toggle(`dark-mode`)
})


addition.addEventListener(`click`, function (){
 count++;
countDisplay.textContent=count;

})


subtraction.addEventListener(`click`, function(){
    if(count>0){
     count--;
    }
    countDisplay.textContent=count;
})



resetBtn.addEventListener(`click`, function(){
    count=0;
    countDisplay.textContent=count;
});



const loadBtn=document.getElementById(`load`);

const outPut=document.getElementById(`output`)


loadBtn.addEventListener(`click`,function(){
  outPut.innerHTML=(`Loading.....`)

fetch(`https://jsonplaceholder.typicode.com/users`).then(function(response){

    return response.json();
}).then(function(data){
    console.log(data)
    outPut.innerHTML= data.length;

    let html=``;


   const displayRes=data.map((user)=>{
    return` <div class="user-card">
                <h3>${user.name} </h3>
                <p><strong>Email</strong>: ${user.email}</p>
                <p><strong>Phone</strong>: ${user.phone}</p>
               

            </div>`
      

   })
   
   outPut.innerHTML=displayRes;

})





}

)