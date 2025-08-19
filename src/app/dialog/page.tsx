"use client";

import Button from "@/components/button";
import Dialog from "@/components/dialog";
import { useState } from "react";

export default function Page() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">Dialog Example</h1>
      <Button onClick={handleOpen}>Open Dialog</Button>
      <Dialog isOpen={isOpen} onClose={handleClose} title="Dialog Title">
        <div className="flex flex-col gap-4">
          <p>Dialog Content</p>
        </div>
        <div className="flex justify-between gap-4 w-full">
          <Button
            onClick={handleClose}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md cursor-pointer duration-300 w-1/2"
          >
            Confirm
          </Button>
          <Button
            onClick={handleClose}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md cursor-pointer duration-300 w-1/2"
          >
            Cancel
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
