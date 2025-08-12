class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: string;

    constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    public slowDown(amount: number): void {
        this.speed -= amount;
        if (this.speed < 0) this.speed = 0;
    }

    public speedUp(amount: number): void {
        this.speed += amount;
    }

    public showSpeed(): void {
        console.log(`Tốc độ hiện tại: ${this.speed} km/h`);
    }
}

class Bicycle extends Vehicle {
    private gear: number;

    constructor(name: string, speed: number, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }

    public showInfo(): void {
        console.log(`Tên: ${this.name}`);
        console.log(`Tốc độ: ${this.speed} km/h`);
        console.log(`ID: ${this.id}`);
        console.log(`Số bánh răng: ${this.gear}`);
    }
}

const bike = new Bicycle("Xe đạp thể thao", 10, "B001", 18);
bike.showInfo();
bike.speedUp(5);
bike.showSpeed();
bike.slowDown(8);
bike.showSpeed();
bike.showInfo();
