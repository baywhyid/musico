/*UNTUK DOM TESTING*/

//prompt method
const btn = document.getElementById("prompt-btn");
const output = document.getElementById("output");
btn.addEventListener("click", () => {
  const userName = prompt("Siapa Kamu?", "Aku?");
  output.textContent = `${userName}!`;
});

//password input
const passInput = document.getElementById("password-input");
const passBtn = document.getElementById("pass-btn");
const passOutput = document.getElementById("pass-output");
const passDialog = document.getElementById("pass-dialog");
const passCloseBtn = document.getElementById("pass-close-btn");
const passCode = "6767";
let passAttempts = 0;
passBtn.addEventListener("click", () => {
  const password = passInput.value;
  if (password === "") {
    passOutput.textContent = "Masukan Sandi";
  }
  else if (password === passCode) {
    passOutput.textContent = "Benar";
    passDialog.showModal();
    passInput.value = "";
    passAttempts = 0;
  }
  else {
  passAttempts++;

  if (passAttempts >= 4) {
    passOutput.textContent = "Terlalu banyak percobaan!";
  } else {
    passOutput.textContent = `Sandi salah! Percobaan: ${passAttempts}`;
  }
}
});
passCloseBtn.addEventListener("click", () => {
  passDialog.close();
  passOutput.textContent = "";
});

//TEST PILIHAN
const testBtn1 = document.getElementById("testBtn1");
const testBtn2 = document.getElementById("testBtn2");
const testBtn3 = document.getElementById("testBtn3");
const testBtn4 = document.getElementById("testBtn4");
const testBtn5 = document.getElementById("testBtn5");
const testOutput = document.getElementById("testOutput");
const showRest = document.querySelectorAll('.btnJs')
testBtn1.addEventListener("click", () => {
    testOutput.textContent = testBtn1.value;
});
testBtn2.addEventListener("click", () => {
    testOutput.textContent = testBtn2.value;
});
testBtn3.addEventListener("click", () => {
    testOutput.textContent = testBtn3.value;
});
testBtn4.addEventListener("click", () => {
    testOutput.textContent = `${testBtn1.value} ${testBtn2.value} ${testBtn3.value} ${testBtn4.value}`;
});
testBtn5.addEventListener("click", () => {
    testOutput.textContent = "";
});
showRest.forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log("Tombol diklik!");
    testBtn5.style.display = "block";
  });
});
testBtn5.addEventListener("click", () => {
  testBtn5.style.display = "none";
})

//TEST OPEN BTN

const testBtn6 = document.getElementById("testBtn6");
const testDialog1 = document.getElementById("testDialog1");
const closeDialogBtn1 = document.getElementById("closeDialogBtn1");

testBtn6.addEventListener("click", () => {
  testDialog1.showModal();
  testBtn6.textContent = "X";
});
closeDialogBtn1.addEventListener("click", () => {
  testDialog1.close();
  testBtn6.textContent = "+";
});

//INCLUDES FUNCTION && textTransform

const usrInput = document.getElementById("input-include");
const userOutp = document.getElementById("outputIncl");
const restrcitedBtn = document.getElementById("restrcitedBtn")
let restrcitedUsr = "john, sahri, Bos,Tukam";

restrcitedBtn.addEventListener("click", () => {
if (usrInput.value === "") {
  userOutp.textContent = "Masukan Teks Dulu";
}
else if (restrcitedUsr.toLowerCase().includes(usrInput.value.toLowerCase())) {
    userOutp.textContent = "KAMU DILARANG";
  }
else {
  userOutp.textContent = "YA BOLEH"
}});

//INCREMENT DECREMENT WITH X++ ++X

const incrButton = document.getElementById("totalClick");
const incrOutput = document.getElementById("totalClickOutput");
const decrBtn = document.getElementById("decrClick");
const incrReset = document.getElementById("incrReset");
let clickIncr = 0;

incrButton.addEventListener("click", () => {
  clickIncr++; //clickIncr = clickIncr + 1;
  incrOutput.textContent = clickIncr;

  if (clickIncr === 100) {
    clickIncr = 0;
    incrOutput.textContent = clickIncr;
  }
})

decrBtn.addEventListener("click", () => {
  if(clickIncr > 0) {
    clickIncr--; //clickIncr = clickIncr - 1;
    incrOutput.textContent = clickIncr;
  }
})

incrReset.addEventListener("click", () => {
  if (clickIncr === 0) {
    incrOutput.textContent = "Value kosong"
  }
  else {
    clickIncr = 0;
    incrOutput.textContent = clickIncr;
  }
})

//testt if modal dan &&
const ifModal = document.getElementById("modalInputIft");
const ifDialog = document.getElementById("modalDialogIft");
const ifClose = document.getElementById("ifClose");
const ifSubmit = document.getElementById("ifSubmit");
const ifOutput = document.getElementById("ifModaSlOut1");
const ifOutput2 = document.getElementById("ifModalOut2");
const ifInput1 = document.getElementById("ifInput1");
const ifInput2 = document.getElementById("ifInput2")
const ifDialog2 = document.getElementById("modalDialogIft2");
const ifOutput3 = document.getElementById("ifModalOut3")

ifModal.addEventListener("click", () => {
  ifDialog.showModal()
})

ifClose.addEventListener("click", () => {
  ifDialog.close()
})

ifSubmit.addEventListener("click", () => {
  let age = Number(ifInput2.value);
  const name = ifInput1.value;
  if (age >= 18 && name === "") {
   ifOutput.textContent = `Nama tidak boleh kosong`;
 }
 else if (ifInput2.value === "" && name === "") {
  ifOutput.textContent = `Masukan data dulu`;
 }
 else if (age >= 18) {
   ifOutput.textContent = `Halo ${name} kamu eligible`;
   ifInput1.disabled = true;
   ifInput2.disabled = true;
 }
 else {
  ifOutput.textContent = `Maaf, Kamu tidak memenuhi syarat`;
 }
 const userAge = age < 15 ? `Bocil` : ``;
 ifOutput3.textContent = `Minggir kamu ${userAge}`;
})

//OR Operator
let userName;
const testOut2 = document.getElementById("testOutput2");

if (userName || `Guest`) {
  testOut2.textContent = `Guest`; //userName kosong jadi harusnya false, tapi karena `Guest` dianggap truthy dalam konteks boolean, dia jadi true
}
else {
  testOut2.textContent = "hai";
}

//null coalescing opeartor
const userName1 = userName ?? "Undefined";
const testOut3 = document.getElementById("testOutput3");

testOut3.textContent = userName1;

//MATH RANDOM
const randomBtn = document.getElementById("mRandom");
const randomOut = document.getElementById("mRandOut");
const stpBtn = document.getElementById("stopRandom");

let randomAnimation;
let dots = 0;
randomBtn.addEventListener("click", () => {
  randomAnimation = setInterval(() => {
    randomOut.textContent = Number(Math.random() * 20 + 1).toFixed(2);
    dots = (dots + 1) % 4;
    randomBtn.textContent = ".".repeat(dots);
  }, 100);

  setTimeout(() => {
    clearInterval(randomAnimation)
    randomBtn.textContent = "RANDOM";
  }, 5000);
});

stpBtn.addEventListener("click", () => {
  clearInterval(randomAnimation);
  randomBtn.textContent = "RANDOM";
});

//miniCalc
let firstNumber = document.getElementById("firstNum");
let calcOperator = document.querySelectorAll(".calcOperator");
let secondNumber = document.getElementById("secNum");
const calcOutput = document.getElementById("calcOutput");
let operator;
let total;


calcOperator.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.textContent === "+") {
            operator = "+";
        }
        else if (btn.textContent === "x") {
            operator = "*";
        }
        else if (btn.textContent === "-") {
            operator = "-";
        }
    });
});

const calcReturn = document.getElementById("calcReturn");

calcReturn.addEventListener("click", () => {
  if(operator === "+") {
    total = Number(firstNumber.value) + Number(secondNumber.value);
  }
  calcOutput.textContent = total;
});

//function test
const greetBtn = document.getElementById("funcBtn");
const greetInpt = document.getElementById("funcTest");
const greetOutput = document.getElementById("greetOutput");

function greet(name) {
  return `Hello ${name}`;
}

greetBtn.addEventListener("click", () => {
  if (greetInpt.value === "") {
    greetOutput.textContent = "Nama kosong";
  }
  else {
    greetOutput.textContent = greet(greetInpt.value);
  }
})

//maskedEmail

const maskInput = document.getElementById("maskInput");
const maskOutput = document.getElementById("maskOutput");
const maskSubmit = document.getElementById("maskSubmit");

function maskEmail(email) {
  const atIndex = email.indexOf("@");

  const username = email.slice(0, atIndex);
  const domain = email.slice(atIndex);

  const maskedUsername =
    username[0] +
    "*".repeat(username.length - 2) +
    username.slice(-1);

  return maskedUsername + domain;
}

maskSubmit.addEventListener("click", () => {
  maskOutput.textContent = maskEmail(maskInput.value);
})

//timer countdown
const timerDisplay = document.getElementById("timer");
const startTimerBtn = document.getElementById("startTimer");
let countdown = 0;

let timerInterval;

startTimerBtn.addEventListener("click", () => {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    countdown++;
    timerDisplay.textContent = countdown;

    if (countdown >= 60 && countdown % 60 === 0) {
    minuteDisplay.textContent = `${countdown / 60} menit`;
  }
    else if (countdown >= 990) {
      timerDisplay.style.color = "red";
    }
  }, 1000);
});

//array test
const arrayInput = document.getElementById("arrayInput");
const arrayOutput = document.getElementById("arrayOutput");
const arrayAdd = document.getElementById("arrayAdd");
const errorFedb = document.getElementById("errorFeedback")
const arrayDel = document.getElementById("arrayDel");
const arrayLength = document.getElementById("arrayLength");
const arrayItems = document.getElementById("arrayItems");

let arrayValue = ["Apel", "Pisang", "Mangga", "Teh"];

arrayOutput.textContent = arrayValue.join(", ");

arrayLength.textContent = arrayValue.length;

arrayAdd.addEventListener("click", () => {
  if(arrayInput.value === "") {
    errorFedb.textContent = "Masukan data dulu."
  }
  else {
    arrayValue.push(arrayInput.value);
    arrayOutput.textContent = arrayValue.join(", ");
    arrayInput.value = "";
    errorFedb.textContent = "";
    arrayLength.textContent = arrayValue.length;
  }
});

arrayDel.addEventListener("click", () => {
  if(arrayOutput.textContent === "" && arrayValue.length === 0) {
    errorFedb.textContent = "Sudah Kosong";
    arrayItems.textContent = "";
  }
  else {
    const removedArr = arrayValue.pop();
    arrayOutput.textContent = arrayValue.join(", ");
    arrayLength.textContent = arrayValue.length;
    arrayItems.textContent = `${removedArr} dihapus dari array`
  }
});

//reverse array
const reverseBtn = document.getElementById("reverseBtn");
const reverseStr = document.getElementById("reverseStr");

reverseBtn.addEventListener("click", () => {
  const reversedString = reverseStr.textContent.split("").reverse().join("");
  reverseStr.textContent = reversedString;
});

//profile set with function and object
const changeProfile = document.getElementById("changeProfile");
const profileInfo = document.getElementById("profileInfo");
const profileOutput = document.getElementById("profileOutput");
const profileDialog = document.getElementById("setProfileDialog");
const closeProfile = document.getElementById("profileDialogClose");
const submitProfile = document.getElementById("submitProfile");
const profileForm = document.getElementById("profileForm");
const profileName = document.getElementById("profileName");
const profileAge = document.getElementById("profileAge");
const profileHobby = document.getElementById("profileHobby");
const profileDarkSide = document.getElementById("profileDarkSide");
const modalNotf = document.getElementById("modalNotification")

changeProfile.addEventListener("click", () => {
  profileDialog.showModal();
});

closeProfile.addEventListener("click", () => {
  profileDialog.close();
});

const profileData = {
  name: "",
  age: "",
  hobi: "",
  darkSide: ""
};

profileForm.addEventListener("submit", (event) => {
    event.preventDefault();

    profileData.name = profileName.value;
    profileData.age = profileAge.value;
    profileData.hobi = profileHobby.value;
    profileData.darkSide = profileDarkSide.value;

    alert("Profile berhasil disimpan!");

    profileDialog.close();
});

profileInfo.addEventListener("click", () => {
  if (profileData.name === "" && profileData.age === "" && profileData.hobi === "" && profileData.darkSide === "") {
    profileOutput.textContent = "Data Belum Di-Isi";
  }
  else {
    profileOutput.textContent = `Halo gue ${profileData.name} umur gue ${profileData.age} tahun gue suka ${profileData.hobi} dan sisi gelap gw (${profileData.darkSide})`;
  }
})
//animasi muka
  const pupils = document.querySelectorAll(".pupil");

    document.addEventListener("mousemove", (event) => {
        pupils.forEach((pupil) => {
            const eye = pupil.parentElement;
            const rect = eye.getClientRects()[0];

            const eyeX = rect.left + rect.width / 2;
            const eyeY = rect.top + rect.height / 2;

            const angle = Math.atan2(
                event.clientY - eyeY,
                event.clientX - eyeX
            );

            const x = Math.cos(angle) * 15;
            const y = Math.sin(angle) * 15;

            pupil.style.transform = `translate(${x}px, ${y}px)`;
        });
    });