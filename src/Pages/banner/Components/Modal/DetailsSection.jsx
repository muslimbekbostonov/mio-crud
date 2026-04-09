import { useRef, useEffect, useState } from "react";
import DatePicker from "../DatePicker";
import { Calendar, Paperclip, X } from "lucide-react";

const ALLOWED = ["image/png", "image/jpeg", "image/svg+xml", "image/webp"];

function ImageInput({ fileState, onFileChange, onFileRemove, showEmptyError }) {
  const [error, setError] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const hasFile = !!(fileState.file || fileState.url);
  const showRedBorder = !!error || (showEmptyError && !hasFile);

  function handleChange(e) {
    const selected = e.target.files[0];
    if (!selected) return;
    if (!ALLOWED.includes(selected.type)) {
      setError("Wrong image format. Supported: png, jpeg, svg, webp");
      return;
    }
    setError("");
    onFileChange(selected);
  }

  function handleRemove() {
    setError("");
    onFileRemove();
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="flex flex-col gap-1.5 pb-4 border-b-2 border-[#EDEDED]">
      <p className="text-sm text-[#0B0B0B]">
        <span className="text-[#E73C50]">* </span>Banner image
      </p>

      <div
        onClick={() => inputRef.current?.click()}
        className={`flex justify-between items-center py-2.5 px-3 border rounded-lg cursor-pointer transition
          ${
            showRedBorder
              ? "border-[#E73C50]"
              : focused
                ? "border-[#1D1D1E]"
                : "border-[#CCCCCC] hover:border-[#1D1D1E]"
          }`}
      >
        <span
          className={`text-sm truncate ${hasFile ? "text-[#0B0B0B]" : "text-[#AAAAAA]"}`}
        >
          {fileState.file
            ? fileState.file.name
            : fileState.url
              ? fileState.url.split("/").pop()
              : "Choose file"}
        </span>
        {hasFile ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleRemove();
            }}
            className="text-[#757575] hover:text-[#E73C50] shrink-0"
          >
            <X size={16} />
          </button>
        ) : (
          <Paperclip size={18} className="text-[#757575] shrink-0" />
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        className="hidden"
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />

      {error && <p className="text-xs text-[#E73C50]">{error}</p>}
      {!error && showEmptyError && !hasFile && (
        <p className="text-xs text-[#E73C50]">This field is required</p>
      )}
      <p className="text-xs text-[#757575]">The image of that banner</p>
    </div>
  );
}

export default function DetailsSection({
  activeUntil,
  unlimited,
  onActiveUntilChange,
  onUnlimitedChange,
  image,
  onImageChange,
  onImageRemove,
  bannerUrl,
  onBannerUrlChange,
  trySubmit,
}) {
  const hasDate = !!activeUntil;
  const showDateError = trySubmit && !hasDate;
  const showUrlError = trySubmit && !bannerUrl.trim();
  const dateRef = useRef(null);

  useEffect(() => {
    if (showDateError && dateRef.current) {
      dateRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [showDateError]);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <h2 className="text-[#0B0B0B] text-[20px] font-semibold mb-4">Details</h2>

      {/* ── Active until — overflow yo'q, DatePicker erkin ochiladi ── */}
      <div className="flex flex-col gap-2 pb-4 border-b-2 border-[#EDEDED]">
        <p className="text-sm font-medium text-[#0B0B0B]">
          <span className="text-[#E73C50]">*</span> Active until
        </p>

        {unlimited && !hasDate ? (
          <div
            ref={dateRef}
            onClick={() => onUnlimitedChange(false)}
            className={`flex justify-between items-center py-2.5 px-3 border rounded-lg bg-[#F0F0F0] cursor-pointer
              ${showDateError ? "border-[#E73C50]" : "border-[#CCCCCC]"}`}
          >
            <span className="text-sm text-[#757575]">
              Title<span className="text-[#E73C50]"> *</span>
            </span>
            <Calendar size={16} className="text-[#757575] shrink-0" />
          </div>
        ) : (
          <div ref={dateRef}>
            <DatePicker
              value={activeUntil}
              onChange={onActiveUntilChange}
              placeholder="Choose date"
              showError={showDateError && !hasDate}
            />
          </div>
        )}

        {showDateError && (
          <p className="text-xs text-[#E73C50]">This field is required</p>
        )}

        {/* Unlimited toggle */}
        <div className="flex justify-between items-center gap-2">
          <p className="text-[#000000] text-[13px]">Unlimited time setting</p>
          <div
            onClick={() => onUnlimitedChange(!unlimited)}
            className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200
              ${unlimited ? "bg-[#933DFF]" : "bg-[#0000000D]"}`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transform transition-transform duration-200
                ${unlimited ? "translate-x-4.5" : "translate-x-0"}`}
            />
          </div>
        </div>
      </div>

      {/* ── Pastki qism — bu yerda scroll ishlaydi ── */}
      <div className="flex flex-col gap-4 overflow-y-auto simple-scroll pt-4 pb-2">
        {/* Banner image */}
        <ImageInput
          fileState={image}
          onFileChange={onImageChange}
          onFileRemove={onImageRemove}
          showEmptyError={trySubmit}
        />

        {/* Banner URL */}
        <div className="flex flex-col gap-2">
          <p className="text-sm text-[#0B0B0B] font-medium">
            <span className="text-[#E73C50]">* </span>Banner URL
          </p>
          <div
            className={`flex items-center py-2.5 px-3 border rounded-lg transition
              ${
                showUrlError
                  ? "border-[#E73C50]"
                  : "border-[#CCCCCC] focus-within:border-[#1D1D1E] hover:border-[#1D1D1E]"
              }`}
          >
            <input
              className="w-full outline-none text-sm"
              placeholder="Enter URL"
              type="text"
              value={bannerUrl}
              onChange={(e) => onBannerUrlChange(e.target.value)}
            />
          </div>
          {showUrlError && (
            <p className="text-xs text-[#E73C50]">This field is required</p>
          )}
          <p className="text-[13px] text-[#757575]">
            The link the user will be redirected to when they click the banner
          </p>
        </div>
      </div>
    </div>
  );
}
