const p = document.getElementById("p");
const cp = document.getElementById("cp");
const msg = document.getElementById("msg");

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    input.type = input.type === "password" ? "text" : "password";
}

const ra = document.getElementById("ra");
const pa = document.getElementById("pa");
const checkbox = document.getElementById("sameAddress");

checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
        pa.value = ra.value;
    }
});

const validateNumber = (input, errorElement, requiredLength) => {
    const regex = /^\d+$/;
    if (input.value === "") {
        errorElement.textContent = "";
    } else if (!regex.test(input.value) || input.value.length !== requiredLength) {
        errorElement.textContent = `Must be ${requiredLength} digits`;
    } else {
        errorElement.textContent = "";
    }
};

const cn = document.getElementById("cn");
const wn = document.getElementById("wn");
const adh = document.getElementById("adh");
const cnt = document.getElementById("cnt");
const wnt = document.getElementById("wnt");
const adhmsg = document.getElementById("adhmsg");

cn.addEventListener("input", () => validateNumber(cn, cnt, 10));
wn.addEventListener("input", () => validateNumber(wn, wnt, 10));
adh.addEventListener("input", () => validateNumber(adh, adhmsg, 12));

cp.addEventListener("input", () => {
    if (cp.value === "") {
        msg.textContent = "";
    } else if (cp.value !== p.value) {
        msg.style.color = "red";
        msg.textContent = "Passwords do not match";
    } else {
        msg.style.color = "green";
        msg.textContent = "Passwords match";
    }
});

const imageUpload = document.getElementById("imageUpload");
const imagePreview = document.getElementById("imagePreview");

imageUpload.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        imagePreview.src = URL.createObjectURL(file);
        imagePreview.style.display = "block";
    } else {
        imagePreview.style.display = "none";
    }
});

const form = document.getElementById("fullForm");
form.addEventListener("submit", (e) => {
    let valid = true;

    if (cn.value.length !== 10) {
        cnt.textContent = "Invalid Number";
        valid = false;
    } else {
        cnt.textContent = "";
    }

    if (wn.value.length !== 10) {
        wnt.textContent = "Invalid Number";
        valid = false;
    } else {
        wnt.textContent = "";
    }

    const aadhaarRegex = /^[2-9]\d{11}$/;
    if (!aadhaarRegex.test(adh.value)) {
        adhmsg.textContent = "Enter a valid Aadhaar number";
        valid = false;
    } else {
        adhmsg.textContent = "";
    }

    if (cp.value !== p.value) {
        msg.style.color = "red";
        msg.textContent = "Passwords do not match";
        valid = false;
    }

    if (!valid) {
        e.preventDefault();
        return;
    }

    const confirmSubmit = confirm("Are you sure you have filled the right details?");
    if (!confirmSubmit) {
        e.preventDefault();
    }
});