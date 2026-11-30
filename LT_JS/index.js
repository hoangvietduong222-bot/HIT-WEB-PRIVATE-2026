const usernameEle = document.getElementById("username");
const passwordEle = document.getElementById("password");
const emailEle = document.getElementById("email");
const btnEle = document.getElementById("btn");

btnEle.addEventListener("click", (e) => {
  e.preventDefault();
  const passwordRegax = /^ [A-Z][a-z] {1,8}$/;
  console.log("Value: ", passwordEle.value);
  if (passwordRegax.test(passwordEle.value)) {
    alert("Dang nhap thanh cong");
  } else {
    alert("Dang nhap that bai");
  }
});
