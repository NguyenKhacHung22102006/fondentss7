class Account {
    public id: string;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: string, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }

    public login(): void {
        console.log("Chức năng đăng nhập sẽ được ghi đè ở lớp con.");
    }

    public logout(): void {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}

class userAcc extends Account {
    public status: "active" | "banned";

    constructor(id: string, userName: string, password: string, role: string, status: "active" | "banned") {
        super(id, userName, password, role);
        this.status = status;
    }

    public override login(): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        } else {
            console.log("Tài khoản đã bị khóa");
        }
    }
}

let user1 = new userAcc("U001", "Nguyen Van A", "123456", "user", "active");
user1.login();
user1.logout();

let user2 = new userAcc("U002", "Tran Van B", "abcdef", "user", "banned");
user2.login();
user2.logout();
