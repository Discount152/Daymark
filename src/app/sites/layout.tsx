/** Tenant site preview routes — no Daymark product header/footer (see root + `(daymark)` layouts). */
export default function PublicSitesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="flex min-h-full flex-1 flex-col">{children}</div>;
}
