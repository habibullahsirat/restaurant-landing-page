import { fHead } from "../../fonts";

type Props = { title: string; subtitle: string; light?: boolean };

export default function SectionHeading({ title, subtitle, light = false }: Props) {
  return (
    <div className="text-center">
      <h2
        className={`${fHead} text-[34px] font-black leading-tight min-[992px]:text-[42px] ${
          light ? "text-white" : "text-[#222]"
        }`}
      >
        {title}
      </h2>
      <p className={`${fHead} mt-2 text-[14px] tracking-wide lg:text-[16px] ${light ? "text-[#b5b5b5]" : "text-[#999]"}`}>
        {subtitle}
      </p>
    </div>
  );
}
