let name; //zmienna przechowywująca imię
let age; //zmienna przechowywująca wiek
let dateOfEmployment; //zmienna przechowywująca date zatrudnienia
let position; //zmienna przechowywująca stanowisko w pracy
let department; //zmienna przechowywująca dział w pracy
let phone; //zmienna przechowywująca telefon
let email; //zmienna przechowywująca mail
let residentialAddress;
let identificator;
let isActive; //zmienna przechowywująca czy pracownik jest aktywny

function showInfo() {
    console.log("---INFO---");
    console.log(`name: ${name}`);
    console.log(`age: ${age}`);
    console.log(`dateOfEmployment: ${dateOfEmployment}`);
    console.log(`position: ${position}`);
    console.log(`department: ${department}`);
    console.log(`phone: ${phone}`);
    console.log(`email: ${email}`);
    console.log(`residentialAddress: ${residentialAddress}`);
    console.log(`identificator: ${identificator}`);
    console.log(`isActive: ${isActive}`);
}

name = "Bartosz Kostrubiec";
age = 67;
dateOfEmployment = "11/09/2001";
position = "Sekretarka";
department = "Reklama";
phone = "0123456789";
email = "bartoszk@gmail.com";
residentialAddress = "Pitulice-Musztarda";
identificator = "#BK1";
isActive = false;


showInfo();
