import { Plus } from "lucide-react";

export default function AddCard({ openModal }) {
  return (
    <div
      onClick={openModal}
      className="w-93.25 h-35.5 rounded-2xl border-dashed border-2 border-[#CCCCCC] flex justify-center items-center cursor-pointer transition-colors duration-200"
    >
      <Plus className="text-[#757575]" />
    </div>
  );
}
