const button = document.getElementById("btnGenerator");
const paswwordBox = document.getElementById("password");
const copyButton = document.getElementById("copy");

const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+}{|\/><=-`~[]";

    let password = "";
    const passwordLenght = 10;

    for (let i = 0; i < passwordLenght; i++) {
        password += chars.charAt(Math.random() * chars.length);
        console.log(password);
    }
    paswwordBox.value = password;

}


button.addEventListener("click", generatePassword);

copyButton.addEventListener("click", () => {
    const copyPassword = paswwordBox.value.trim();

    if (!copyPassword) {
        alert("هیچ پسوردی انتخاب نشده است. لطفا یک پسورد ایجاد کنید.");
        return;
    }

    navigator.clipboard.writeText(copyPassword).then(() => {
        alert("پسورد شما با موفقیت در کلیپ بورد ذخیره شد.");
    });

})