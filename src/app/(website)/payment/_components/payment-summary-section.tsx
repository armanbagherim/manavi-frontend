"use client";
import React, { JSX } from "react";

export const PaymentSummarySection = (): JSX.Element => {
  return (
    <header className="w-full relative">
      <div className="flex items-center px-4 py-3">
        <div className="flex items-center justify-center px-4 py-0">
          <span className="font-medium text-[#616161] text-lg">
            تکمیل پرداخت
          </span>
        </div>
      </div>
    </header>
  );
};
