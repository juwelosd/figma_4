class student {
  constructor(name, roll, age, department) {
    this.name = name;
    this.roll = roll;
    this.age = age;
    this.department = department;
  }
  studentDetails() {
    console.log(
      ` name: ${this.name},roll:${this.roll}, age:${this.age},department:${this.department}`
    );
  }
}

class teacher extends student {
  constructor(name, roll, age, department) {
    super(name, roll, age,  department)
  }

  teacherDetails() {
    console.log( `name: ${this.name}, roll:${this.roll}, age: ${this.age},department: ${this.department}`);

    super.studentDetails();

    return 0
  }
}
const teacherOne = new teacher("Akash", "234580", 30, "cst");
const teacherTwo = new teacher("Sagor", "452360", 27, "rac");
const teacherThree = new teacher("Nahid", "103090", 37, "cont");
delete teacherOne.roll
delete teacherTwo.roll
delete teacherThree.roll

teacherOne.teacherDetails();
teacherTwo.teacherDetails();
teacherThree.teacherDetails();

// const studentOne = new student("Niloy", "222350", 23, "cst");
// const studentTwo = new student("Akash", "222349", 21, "cst");
// const studentThree = new student("Nil", "222351", 22, "cst");

// studentOne.studentDetails();
// studentTwo.studentDetails();
// studentThree.studentDetails();
