    function getUserDashboard(user){
        let displayName =
            user.profile?.name || "Guest";
        let avatarImg =
            user.profile?.avatar || "default-avatar.png";
        let adminPanel =
            user.isLoggedIn === true &&
            user.role === "ADMIN" &&
            "--- OPEN ADMIN PANEL ---";
        let statusColor =
            user.status === "active" 
            ? "green"
            : "gray";
        return {
        displayName,
        avatarImg,
        adminPanel,
        statusColor
};
    }
const user1 = { isLoggedIn: true, role: "ADMIN", status: "active", profile: { name: "Hoàng", avatar: "my-pic.jpg" } };
console.log(getUserDashboard(user1));
const user2 = { isLoggedIn: true, role: "USER", status: "inactive" };
console.log(getUserDashboard(user2));
const user3 = { isLoggedIn: false, role: "USER", profile: { name: "", avatar: null } };
console.log(getUserDashboard(user3));
const user4 = {
    isLoggedIn: true,
    role: "ADMIN",
    status: "active",
    profile: null
};
console.log(getUserDashboard(user4));
const user5 = {
    isLoggedIn: true,
    role: "USER",
    status: "inactive",
    profile: {
        name: "",
        avatar: ""
    }
};
console.log(getUserDashboard(user5));
const user6 = {
    isLoggedIn: true,
    role: "admin",
    status: "active",
    profile: {
        name: "Hacker",
        avatar: "hack.png"
    }
};
console.log(getUserDashboard(user6));
const user7 = {
    isLoggedIn: 1,
    role: "ADMIN",
    status: "active",
    profile: {
        name: "Fake Admin",
        avatar: "fake.png"
    }
};
console.log(getUserDashboard(user7));
const user8 = {
    isLoggedIn: true,
    role: "ADMIN",
    status: "active",
    profile: "I AM NOT OBJECT"
};
console.log(getUserDashboard(user8));
