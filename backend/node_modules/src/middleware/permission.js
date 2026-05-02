module.exports = (permissions = []) => {
  return (req, res, next) => {
    const role = req.user.role;

    const rolePermissions = {
      admin: ["create", "edit", "delete", "view"],
      editor: ["create", "edit", "view"],
      reader: ["view"],
    };

    const allowed = rolePermissions[role] || [];

    const hasAccess = permissions.every((p) =>
      allowed.includes(p)
    );

    if (!hasAccess) {
      return res.status(403).json({ msg: "Permission denied" });
    }

    next();
  };
};