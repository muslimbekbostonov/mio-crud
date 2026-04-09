import { Plus } from "lucide-react";
import { useState } from "react";
import BannerCard from "../Components/Card/BannerCard";
import AddCard from "../Components/Card/AddCard";

export default function Banner({ banners, setBanners, openModal, onEdit }) {
  const [toastMsg, setToastMsg] = useState(null);
  const [visible, setVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);

  function showToast(msg) {
    if (timeoutId) clearTimeout(timeoutId);
    setToastMsg(msg);
    setVisible(true);
    const id = setTimeout(() => {
      setVisible(false);
      setTimeout(() => setToastMsg(null), 300);
    }, 3000);
    setTimeoutId(id);
  }

  function handleDelete(id) {
    try {
      setBanners((prev) => prev.filter((b) => b.id !== id));
      showToast("Banner has been deleted");
    } catch {
      showToast("Banner was not deleted");
    }
  }

  return (
    <div className="flex-1  flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center py-8 px-5 border-b-2 border-[#EDEDED] shrink-0">
        <h1 className="text-[32px] font-semibold text-[#0B0B0B]">Banner</h1>
        <button
          onClick={openModal}
          className="flex justify-center items-center gap-2 bg-[#933DFF] text-[#FFFFFF] px-4 py-3 font-semibold text-[16px] rounded-[10px]"
        >
          <Plus size={18} />
          Add new banner
        </button>
      </div>

      {banners.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center  gap-2">
          <img
            src="/src/assets/img/Illustration.svg"
            alt="empty"
            className="w-20 h-20"
          />
          <p className="text-[#0B0B0B] font-semibold text-[16px]">
            You have not created a banner yet
          </p>
          <p className="text-[#757575] text-sm text-center max-w-77">
            Banners you've created will appear here. To add a new banner, click
            the add story button
          </p>
        </div>
      ) : (
        <div className="px-5 overflow-y-auto simple-scroll">
          <h2 className="text-[#0B0B0B] font-semibold text-[20px] py-4">
            Your banners
          </h2>
          <div className="flex flex-wrap gap-2">
            {banners.map((banner) => (
              <BannerCard
                key={banner.id}
                banner={banner}
                onEdit={() => onEdit(banner)}
                onDelete={() => handleDelete(banner.id)}
              />
            ))}
            <AddCard openModal={openModal} />
          </div>
        </div>
      )}

      {/* Toast */}
      {toastMsg && (
        <div
          className={`fixed flex justify-between items-center gap-10 px-3 border-2 border-[#757575] bg-[#000000D9] rounded-xl py-2 bottom-6 left-1/2 -translate-x-1/2 z-[100]
            transition-all duration-300 ease-out
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="flex items-center gap-2">
            <img
              src={
                toastMsg === "Banner has been deleted"
                  ? "/src/assets/img/ic_check_filled.svg"
                  : "/src/assets/img/ic_close_filled.svg"
              }
              alt=""
            />
            <p className="text-white text-[16px] font-medium whitespace-nowrap">
              {toastMsg}
            </p>
          </div>
          <button
            className="text-[#000000D9] bg-white px-3 py-2 rounded-lg text-sm font-medium"
            onClick={() => {
              setVisible(false);
              setTimeout(() => setToastMsg(null), 300);
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
