// Q4. Employee Inheritance (Inheritance + Method Overriding + Polymorphism)

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(`${this.name} is doing general ${this.department} work.`);
    }
}

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }

    // Override the parent class method
    work() {
        console.log(`${this.name} is managing the ${this.department} department and a team of ${this.teamSize} people.`);
    }
}

const employee1 = new Employee("Aman", "Development");
const manager1 = new Manager("Riya", "Development", 8);

// Runtime polymorphism: same method call, different behavior
const staff = [employee1, manager1];

staff.forEach(person => {
    person.work();
});
