"use client";
import { useEffect, useRef, useState } from "react";
import { Trash2, Camera } from "lucide-react";

type ImageUploaderProps = {
  onChange: (file: File) => void;
  classname?: string;
  removeImage?: (file: File) => void;
  existingPreview?: string;
  existingFile?: File;
  text: string;
};
export function ImageUploader({
  onChange,
  classname,
  removeImage,
  existingPreview,
  existingFile,
  text,
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    existingPreview || null
  );
  const [file, setFile] = useState<File | null>(existingFile || null);

  useEffect(() => {
    if (existingPreview) {
      setPreviewUrl(existingPreview);
    }
    if (existingFile) {
      setFile(existingFile);
    }
  }, [existingPreview, existingFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setFile(file);
      onChange(file);
    }
  };

  const handleImageRemove = (file: File) => {
    setFile(null);
    setPreviewUrl(null);
    if (removeImage) {
      removeImage(file);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        onClick={() => fileInputRef.current?.click()}
        className={`${classname} overflow-hidden max-h-24 ${
          previewUrl ? "max-w-24" : ""
        }   relative rounded-lg cursor-pointer flex items-center justify-center overflow-hidden `}
      >
        {previewUrl ? (
          <>
            <img
              src={previewUrl}
              alt="Preview"
              className="object-cover w-full h-full"
            />
            <div className="absolute bg-[#cccccc70] rounded-xl p-2 text-white top-2 right-2">
              <Trash2
                onClick={(e) => {
                  e.stopPropagation();
                  if (file !== null) {
                    handleImageRemove(file);
                  }
                }}
              />
            </div>
          </>
        ) : (
          <div className="flex items-center gap-1">
            <Camera size={18} />
            <p className="text-sm font-semibold text-mid-grey">{text}</p>
          </div>
        )}
      </div>
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
