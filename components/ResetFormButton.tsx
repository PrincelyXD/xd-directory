"use client";
import { LucideEyeClosed, X } from "lucide-react";
import Link from "next/link";
import React from "react";

const ResetFormButton = () => {
  const reset = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.closest("form");
    if (form) form.reset();
  };

  return (
    <button type="submit" onClick={reset} className="search-button">
      <Link href="./" className="search-btn text-white ">
       <X className=" size-5"/>
      </Link>
    </button>
  );
};

export default ResetFormButton;
