"use client";

import React from "react";
import { attackCodeString } from "@/utils/attack";

const ConsoleAttackCopyButton = () => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(attackCodeString);
      alert("공격 코드가 복사되었습니다.");
    } catch (err) {
      console.error("복사 실패:", err);
    }
  };

  return (
    <div className="flex flex-col gap-10 items-center justify-center bg-white p-4 rounded-md">
      <p className="text-gray-500 text-md">
        F12를 눌러 콘솔창에 붙여넣어 공격할 수 있습니다.
      </p>

      <button
        onClick={handleCopy}
        className="bg-blue-500 text-white py-2 px-4 rounded-md text-lg"
      >
        Copy Attack Code
      </button>

      <div
        className="flex flex-col gap-2 items-center justify-center bg-gray-100 p-4 rounded-md whitespace-pre-line"
        dangerouslySetInnerHTML={{ __html: attackCodeString }}
      />
    </div>
  );
};

export default ConsoleAttackCopyButton;
