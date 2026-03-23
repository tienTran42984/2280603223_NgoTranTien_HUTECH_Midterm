export const ROLES = {
    ADMIN: "admin",
    USER: "user",
};

export const canEdit = (user) => user?.role === ROLES.ADMIN;
export const canDelete = (user) => user?.role === ROLES.ADMIN;
export const canAdd = (user) => user?.role === ROLES.ADMIN;