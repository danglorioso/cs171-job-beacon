import Link from "next/link";

export default function BackHeader({ title, backHref = "/home", backLabel = "Home" }: { title: string; backHref?: string; backLabel?: string }) {
  return (
    <header className="relative flex h-[63px] shrink-0 items-center justify-center bg-white">
      <Link href={backHref} className="absolute left-[36px] top-[20px] cursor-pointer text-[17px] leading-none text-[#004cff]">
        &lt; {backLabel}
      </Link>
      <h1 className="text-[20px] font-bold leading-none">{title}</h1>
    </header>
  );
}
