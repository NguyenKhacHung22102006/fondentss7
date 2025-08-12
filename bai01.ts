class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    public printInfo(): void {
        console.log(`Tên: ${this.name}`);
        console.log(`Công ty: ${this.company}`);
        console.log(`Số điện thoại: ${this.phone}`);
    }
}

class Manager extends Employee {
    public teamSize: number;

    constructor(name: string, company: string, phone: string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    public override printInfo(): void {
        super.printInfo();
        console.log(`Số lượng thành viên: ${this.teamSize}`);
    }
}

const emp = new Employee("Nguyễn Văn A", "Tech Corp", "0123456789");
emp.printInfo();
const mgr = new Manager("Trần Văn B", "Tech Corp", "0987654321", 5);
mgr.printInfo();
