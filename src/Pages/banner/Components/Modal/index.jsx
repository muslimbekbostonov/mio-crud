import { Plus, X, LoaderCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import DetailsSection from "./DetailsSection";
import CloseConfirmModal from "../CloseConfirmModal";

function useObjectUrl(file) {
  const [objectUrl, setObjectUrl] = useState(null);
  useEffect(() => {
    if (!file) {
      setObjectUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return objectUrl;
}

function PreviewBox({ url, loading }) {
  return (
    <div className="w-full h-44 rounded-xl border-2 border-[#CCCCCC] overflow-hidden flex items-center justify-center bg-[#F8F8F8]">
      {loading ? (
        <LoaderCircle size={24} className="text-[#C5C5C5] animate-spin" />
      ) : url ? (
        <img src={url} alt="preview" className="w-full h-full object-cover" />
      ) : (
        <Plus className="text-[#C5C5C5]" />
      )}
    </div>
  );
}

export default function Modal({
  isOpen,
  closeModal,
  onSave,
  onUpdate,
  editingBanner,
}) {
  const [image, setImage] = useState({ file: null, url: null, loading: false });
  const [activeUntil, setActiveUntil] = useState("");
  const [unlimited, setUnlimited] = useState(false);
  const [bannerUrl, setBannerUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  const [visible, setVisible] = useState(false);
  const toastTimerRef = useRef(null);
  const [trySubmit, setTrySubmit] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);

  const imageObjectUrl = useObjectUrl(image.file);
  const imagePreviewUrl = imageObjectUrl || image.url || null;

  const isEditMode = !!editingBanner;

  const hasImage = !!(image.file || image.url);
  const hasActiveUntil = !!activeUntil;
  const hasUrl = !!bannerUrl.trim();

  const canSave = hasImage && hasActiveUntil && hasUrl && !image.loading;

  // Forma to'ldirilganmi? (biror narsa kiritilganmi)
  const isDirty = hasImage || hasActiveUntil || hasUrl;

  function resetAll() {
    setImage({ file: null, url: null, loading: false });
    setActiveUntil("");
    setUnlimited(false);
    setBannerUrl("");
    setTrySubmit(false);
  }

  useEffect(() => {
    if (!isOpen) return;
    setConfirmClose(false);
    if (editingBanner) {
      setImage({
        file: null,
        url: editingBanner.imageUrl || null,
        loading: false,
      });
      setActiveUntil(editingBanner.activeUntil || "");
      setUnlimited(editingBanner.unlimited || false);
      setBannerUrl(editingBanner.bannerUrl || "");
    } else {
      resetAll();
    }
  }, [isOpen, editingBanner]);

  function handleImageChange(file) {
    setImage({ file: null, url: null, loading: true });
    setTimeout(() => setImage({ file, url: null, loading: false }), 1000);
  }

  function handleImageRemove() {
    setImage({ file: null, url: null, loading: false });
  }

  function showToast(msg) {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMsg(msg);
    setVisible(true);
    toastTimerRef.current = setTimeout(() => {
      setVisible(false);
      setTimeout(() => setToastMsg(null), 300);
    }, 3000);
  }

  function handleSave() {
    if (saving) return;
    if (!canSave) {
      setTrySubmit(true);
      return;
    }
    setSaving(true);

    setTimeout(() => {
      try {
        const bannerData = {
          imageUrl: imagePreviewUrl,
          activeUntil,
          unlimited,
          bannerUrl,
        };

        if (isEditMode) {
          onUpdate({ ...editingBanner, ...bannerData });
        } else {
          onSave(bannerData);
        }

        setSaving(false);
        closeModal();
        showToast(
          isEditMode
            ? "Banner changed successfully"
            : "Banner posted successfully",
        );
      } catch {
        setSaving(false);
        showToast("Something went wrong. Please try again.");
      }
    }, 1500);
  }

  // Yopishga urinish — dirty bo'lsa confirm so'raydi
  function tryClose() {
    if (saving) return;
    if (isDirty) {
      setConfirmClose(true);
    } else {
      closeModal();
    }
  }

  function handleConfirmClose() {
    setConfirmClose(false);
    closeModal();
  }

  function handleCancelClose() {
    setConfirmClose(false);
  }

  function handleCancel() {
    tryClose();
  }

  return (
    <>
      <div
        onClick={(e) => e.target === e.currentTarget && !saving && tryClose()}
        className={`fixed inset-0 z-50 flex p-6 justify-end transition-all duration-300
          ${isOpen ? "bg-black/40 pointer-events-auto" : "bg-black/0 pointer-events-none"}`}
      >
        <div
          className={`bg-white w-130 rounded-2xl overflow-hidden max-h-full flex flex-col transition-all duration-300
            ${isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
        >
          {/* Header */}
          <div className="shrink-0 bg-white flex justify-between items-center p-4 border-b border-[#EDEDED]">
            <h2 className="text-[20px] font-semibold text-[#0B0B0B]">
              {isEditMode ? "Edit banner" : "Add new banner"}
            </h2>
            <button
              onClick={tryClose}
              disabled={saving}
              className="rounded-full bg-[#0000000D] p-2 hover:bg-[#00000019] transition-colors duration-200"
            >
              <X className="text-[#757575]" size={20} />
            </button>
          </div>

          {/* Content — scroll bo'ladi */}
          <div className="flex-1 overflow-y-auto simple-scroll flex flex-col gap-4 px-4 pt-4 pb-2">
            <PreviewBox url={imagePreviewUrl} loading={image.loading} />
            <DetailsSection
              activeUntil={activeUntil}
              unlimited={unlimited}
              onActiveUntilChange={setActiveUntil}
              onUnlimitedChange={setUnlimited}
              image={image}
              onImageChange={handleImageChange}
              onImageRemove={handleImageRemove}
              bannerUrl={bannerUrl}
              onBannerUrlChange={setBannerUrl}
              trySubmit={trySubmit}
            />
          </div>

          {/* Footer */}
          <div className="shrink-0 bg-white flex justify-end gap-3 p-4 border-t border-[#EDEDED]">
            <button
              onClick={handleCancel}
              disabled={saving}
              className={`px-6 py-2.5 rounded-xl text-[16px] font-medium transition-colors duration-200
                ${
                  saving
                    ? "bg-[#0000000D] text-[#C5C5C5] cursor-not-allowed"
                    : "bg-[#F4ECFF] text-[#933DFF] hover:bg-[#ecdeff] cursor-pointer"
                }`}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className={`px-6 py-2.5 rounded-xl text-[16px] font-medium transition-colors duration-200 min-w-22.5 flex items-center justify-center
                ${
                  canSave && !saving
                    ? "bg-[#A964FF] text-white hover:bg-[#7731D0] cursor-pointer"
                    : "bg-[#0000000D] text-[#C5C5C5] cursor-not-allowed"
                }`}
            >
              {saving ? (
                <LoaderCircle
                  size={20}
                  className="animate-spin text-[#C5C5C5]"
                />
              ) : isEditMode ? (
                "Save"
              ) : (
                "Post"
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Close confirm modal */}
      <CloseConfirmModal
        isOpen={confirmClose}
        onCancel={handleCancelClose}
        onConfirm={handleConfirmClose}
      />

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
                toastMsg === "Banner posted successfully" ||
                toastMsg === "Banner changed successfully"
                  ? "/src/assets/img/ic_check_filled.svg"
                  : "/src/assets/img/ic_close_filled.svg"
              }
              alt=""
            />
            <p className="text-[#FFFFFF] text-[16px] font-medium whitespace-nowrap">
              {toastMsg}
            </p>
          </div>
          <button
            className="text-[#000000D9] bg-[#FFFFFF] px-3 py-2 rounded-lg text-sm font-medium"
            onClick={() => {
              setVisible(false);
              setTimeout(() => setToastMsg(null), 300);
            }}
          >
            Close
          </button>
        </div>
      )}
    </>
  );
}
