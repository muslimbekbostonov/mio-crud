import { CircleEllipsis, SquarePen, Trash2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import DeleteModal from "../DeleteModal";

export default function BannerCard({ banner, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const dropdownRef = useRef(null);

  const imageUrl = banner?.imageUrl || null;

  useEffect(() => {
    if (!open) return;
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  return (
    <>
      <div className="w-93.25 h-35.5 rounded-2xl overflow-hidden relative cursor-pointer">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="banner"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full bg-[#F0F0F0]" />
        )}

        <div className="absolute inset-0 p-2.5 flex justify-end">
          <div className="relative" ref={dropdownRef}>
            <CircleEllipsis
              className="text-white cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((o) => !o);
              }}
            />

            <div
              className={`absolute right-0 mt-2 w-40 flex flex-col rounded-2xl shadow-lg p-2 bg-white border border-[#E5E5E5] z-20
                transition-all duration-200 origin-top-right
                ${
                  open
                    ? "opacity-100 scale-100 pointer-events-auto"
                    : "opacity-0 scale-95 pointer-events-none"
                }`}
            >
              <button
                onClick={() => {
                  setOpen(false);
                  onEdit && onEdit();
                }}
                className="flex items-center gap-2 text-[#0B0B0B] text-sm px-3 py-2 rounded-xl hover:bg-[#F5F5F5]"
              >
                <SquarePen size={16} />
                Edit banner
              </button>
              <button
                onClick={() => {
                  setOpen(false);
                  setDeleteOpen(true);
                }}
                className="flex items-center gap-2 text-[#E73C50] text-sm px-3 py-2 rounded-xl hover:bg-[#F5F5F5]"
              >
                <Trash2 size={16} />
                Delete banner
              </button>
            </div>
          </div>
        </div>
      </div>

      <DeleteModal
        isOpen={deleteOpen}
        onCancel={() => setDeleteOpen(false)}
        onDelete={() => {
          setDeleteOpen(false);
          onDelete && onDelete();
        }}
      />
    </>
  );
}
