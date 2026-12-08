import React from "react";
import type { Metadata } from "next";
import WhatsAppStepForm from "@/components/WhatsAppStepForm";

export const metadata: Metadata = {
  title: "卓思棋院-九龍城分校 | 課程查詢及預約試堂",
  description:
    "填寫簡單資料預約 EC 卓思棋院九龍城分校棋藝試堂（國際象棋、中國象棋、圍棋）。",
  robots: { index: false, follow: false },
};

export default function KowloonWhatsAppFormPage() {
  return (
    <WhatsAppStepForm
      branchTitle="卓思棋院-九龍城分校"
      phoneRaw="85246144561"
      defaultMode="實體課 (九龍城)"
      sourceLabel="Google搜尋"
    />
  );
}
