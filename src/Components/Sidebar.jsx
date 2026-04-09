import { NavLink } from "react-router-dom";

const items = [
  { name: "Story", path: "/story" },
  { name: "Banner", path: "/banner" },
  { name: "Catalog", path: "/catalog" },
  { name: "Product", path: "/product" },
];

export default function Sidebar() {
  return (
    <aside className="w-62 h-screen border-[#EDEDED] border-r flex flex-col">
      {/* TOP */}
      <div className="p-4 border-b border-[#EDEDED] font-bold">MIO BEAUTY</div>

      {/* MIDDLE */}
      <div className="flex-1 p-2">
        {items.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md text-sm transition ${
                isActive
                  ? "bg-gray-100 font-medium text-black"
                  : "text-gray-500 hover:bg-gray-50"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-[#EDEDED] text-sm text-gray-500">
        Admin
      </div>
    </aside>
  );
}
