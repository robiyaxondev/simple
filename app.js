let name = 'LITECH IT ACADEMY'
let logo = document.querySelector('#logo')
let count = 0; 
const countId = document.getElementById("count");
const btn = document.getElementById("plus-btn");
logo.innerHTML = name

  btn.addEventListener("click", () => {
    count += 2; 
    countId.textContent = "COUNT: " + count;
  });
