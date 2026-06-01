"use client";
import { ReactNode } from "react";

interface Props {
  left: ReactNode;
  right: ReactNode;
}

export default function MainLayout({ left, right }: Props) {
  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:px-24">
      <div className="lg:flex lg:gap-4">
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
          {left}
        </header>

        <main className="pt-24 lg:w-1/2 lg:py-24">
          {right}
        </main>
      </div>
    </div>
  );
}
