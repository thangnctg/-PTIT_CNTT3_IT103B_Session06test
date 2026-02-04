let str = "Quý, Nam, Lan, Hùng, Nam";
let students = str.split(", ");

students.reverse();

if (students.includes("Lan")) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}

console.log(students.indexOf("Nam"));


