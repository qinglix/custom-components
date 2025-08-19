import React, { useEffect, useRef, useState } from "react";
import Button from "./button";
import { X } from "lucide-react";

export default function Dialog({
  className,
  children,
  isOpen,
  onClose,
  title,
  allowCloseByClickOutside = true,
  ...props
}: React.ComponentProps<"div"> & {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  allowCloseByClickOutside?: boolean;
}) {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [animationEnd, setAnimationEnd] = useState<boolean>(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!allowCloseByClickOutside) return;

    const handleClickOutside = (event: MouseEvent) => {
      // 判断点击的位置是否在dialog内部
      if (
        dialogRef.current &&
        !dialogRef.current.contains(event.target as Node)
      ) {
        console.log("点击了Dialog外部");
        onClose();
      }
      console.log("点击了Dialog内部");
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  });

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setAnimationEnd(false);
    } else {
      setIsVisible(false);
      setAnimationEnd(false);
      const timer = setTimeout(() => {
        setAnimationEnd(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && animationEnd) return null;

  return (
    <div>
      {/* 遮罩层 */}
      <div
        className="z-10 fixed inset-0 bg-black flex items-center justify-center transition-opacity duration-300"
        style={{
          opacity: isVisible ? 0.5 : 0,
        }}
      />
      {/* 弹窗主体 */}
      <div
        ref={dialogRef}
        className="z-20 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-4 bg-white p-4 rounded-md w-1/2 transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div className="flex justify-between items-center w-full">
          <h1 className="text-xl font-bold text-center">{title}</h1>
          <X className="w-6 h-6 cursor-pointer" onClick={() => onClose()} />
        </div>
        <div className="flex flex-col gap-4 w-full">{children}</div>
      </div>
    </div>
  );
}
