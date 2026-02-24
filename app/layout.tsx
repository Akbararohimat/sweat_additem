import "./globals.css"
import Image from "next/image"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen bg-[#1A1F2C] text-white">

          {/* SIDEBAR  */}
          <aside className="w-[260px] bg-[#141A26] px-6 py-8 flex flex-col border-r border-[#232838]">

            {/* Logo */}
            <div className="mb-14">
              <Image
                src="/Group-17.png"
                alt="Simanis Logo"
                width={140}
                height={40}
                priority
              />
            </div>

            {/* Menu */}
            <nav className="flex flex-col gap-4 text-[15px]">

              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#1E2433] text-[#8F9BB3]">
                Dashboard
              </div>

              {/* Active */}
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#D4AF37] text-black font-semibold shadow-[0_0_20px_rgba(212,175,55,0.35)]">
                Items
              </div>

              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#1E2433] text-[#8F9BB3]">
                Settings
              </div>

              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#1E2433] text-[#8F9BB3]">
                History
              </div>

              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#1E2433] text-[#8F9BB3]">
                Users
              </div>

            </nav>
          </aside>

          {/* MAIN AREA */}
          <div className="flex-1 flex flex-col">

            {/* TOP BAR */}
            <div className="h-[80px] flex items-center justify-between px-12 border-b border-[#232838] bg-[#1A1F2C]">
              <p className="text-[#8F9BB3] text-sm">
                Inventory <span className="mx-2">{">"}</span>
                <span className="text-white font-semibold ml-2">
                  Add New Item
                </span>
              </p>

              {/* Right User Profile */}
              <div className="flex items-center gap-8">
                <div className="h-8 w-px bg-[#232838]" />
                <div className="w-10 h-10 rounded-full bg-gray-300" />
              </div>
            </div>

            {/*  CONTENT  */}
            <main className="flex-1 p-12">
              {children}
            </main>

          </div>

        </div>
      </body>
    </html>
  )
}