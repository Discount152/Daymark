import { DaymarkProductShell } from "@/components/layout/daymark-product-shell";

export default function DaymarkProductLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DaymarkProductShell>{children}</DaymarkProductShell>;
}
