class Account {
    public id: string;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: string, userName: string, password: string, isLogin: boolean, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }

    public login(password: string): boolean {
        console.log("Chức năng đăng nhập sẽ được ghi đè ở lớp con");
        return false;
    }

    public logout(): void {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        } else {
            console.log("Bạn chưa đăng nhập");
        }
    }

    protected checkPassword(password: string): boolean {
        return this.password === password;
    }
}

class userAcc extends Account {
    public status: "active" | "banned";

    constructor(id: string, userName: string, password: string, isLogin: boolean, role: string, status: "active" | "banned") {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }

    public override login(password: string): boolean {
        if (this.status === "active") {
            if (this.checkPassword(password)) {
                this.isLogin = true;
                console.log(`${this.userName} đăng nhập thành công`);
                return true;
            } else {
                console.log("Sai mật khẩu");
                return false;
            }
        } else {
            console.log(`Tài khoản ${this.userName} đã bị khóa`);
            return false;
        }
    }
}

class adminAcc extends Account {
    public banUser(user: userAcc): void {
        user.status = "banned";
        console.log(`Người dùng ${user.userName} đã bị khóa`);
    }
}
let user1 = new userAcc("1", "user1", "pass123", false, "user", "active");
let admin1 = new adminAcc("100", "admin", "adminpass", false, "admin");
user1.login("pass123");
admin1.banUser(user1);
user1.login("pass123");
