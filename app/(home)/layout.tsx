export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="max-w-full md:max-w-2/3 mx-auto bg-amber-500 h-screen">{children}</div>;
}
