window.onload = () => {
  //  Õ„Ì· ¬Œ— ﬂ·„… „—Ê— „‰ localStorage
  const lastPassword = localStorage.getItem("lastPassword");
  if(lastPassword){
    document.getElementById('output').textContent = lastPassword;
    checkStrength(lastPassword);
  }
}

function generatePassword() {
  const length = document.getElementById('length').value;
  const type = document.getElementById('type').value;

  let chars = "";
  if(type === "all") chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  if(type === "letters") chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  if(type === "numbers") chars = "0123456789";

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  document.getElementById('output').textContent = password;

  // Õ›Ÿ ﬂ·„… «·„—Ê— „ƒﬁ «
  localStorage.setItem("lastPassword", password);

  checkStrength(password);
}

function checkStrength(password) {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  const bar = document.getElementById('strengthBar');
  const text = document.getElementById('strengthText');

  if (strength <= 1) {
    bar.style.width = "30%";
    bar.style.background = "linear-gradient(to right,#e74c3c,#c0392b)";
    text.textContent = "÷⁄Ì›… ?";
    text.style.color = "#e74c3c";
  } else if (strength === 2 || strength === 3) {
    bar.style.width = "65%";
    bar.style.background = "linear-gradient(to right,#f39c12,#d35400)";
    text.textContent = "„ Ê”ÿ… ??";
    text.style.color = "#f39c12";
  } else if (strength >= 4) {
    bar.style.width = "100%";
    bar.style.background = "linear-gradient(to right,#27ae60,#2ecc71)";
    text.textContent = "ﬁÊÌ… ?";
    text.style.color = "#27ae60";
  }
}

function copyPassword() {
  const password = document.getElementById('output').textContent;
  if (password && password !== "«÷€ÿ ⁄·Ï «·“— ··Õ’Ê· ⁄·Ï ﬂ·„… „—Ê—") {
    navigator.clipboard.writeText(password).then(() => {
      showToast();
      //  √ÀÌ— ÷Ê¡ ⁄‰œ «·‰”Œ
      const output = document.getElementById('output');
      output.style.boxShadow = "0 0 15px #27ae60";
      setTimeout(() => output.style.boxShadow = "none", 500);
    });
  } else {
    alert("?? ·« ÌÊÃœ ﬂ·„… „—Ê— ·‰”ŒÂ«.");
  }
}

function showToast() {
  const toast = document.getElementById("toast");
  toast.className = "show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 2000);
}
