import React from "react";
import TableModule from "../components/TableModule";

const UserManagement = () => {
  const columns = ["ID", "Name", "Email", "Role", "Status"];
  const data = [
    { id: 1, name: "Ayesha", email: "ayesha@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Irfan", email: "irfan@example.com", role: "Manager", status: "Inactive" },
    { id: 3, name: "Tariq", email: "tariq@example.com", role: "Editor", status: "Active" },
  ];

  return (
    <div>
      <TableModule title="User Management" columns={columns} data={data} />
    </div>
  );
};

export default UserManagement;
