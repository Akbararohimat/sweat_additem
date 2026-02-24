import Image from "next/image"
import { LayoutDashboard, Box, Settings, History, Users, UploadCloud, ChevronDown } from "lucide-react"

 export default function Home() {
  return (
    <div>

      {/* Title */}
      <h1 className="text-4xl font-semibold mb-3">
        Register New Item
      </h1>

      <p className="text-[#8F9BB3] mb-10">
        Fill in the details below to add a new asset to the system.
      </p>

      {/* CARD */}
      <div className="bg-[#232838] rounded-3xl border border-[#2C3245] shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden">

        {/* CONTENT AREA */}
        <div className="grid grid-cols-2">

          {/* LEFT UPLOAD AREA */}
          <div className="p-12 border-r border-[#2C3245] flex items-center justify-center">

            <div className="w-[320px] h-[380px] border-2 border-dashed border-[#D4AF37] rounded-3xl flex flex-col items-center justify-center bg-[#1E2433]">

              {/* Gold Circle */}
              <div className="w-20 h-20 rounded-full bg-[#D4AF37] flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                <span className="text-black text-2xl font-bold">↑</span>
              </div>

              <p className="font-semibold text-white">
                Click to Upload
              </p>

              <p className="text-sm text-[#8F9BB3] mt-2 text-center">
                Or drag and drop <br />
                PNG, JPG, OR SVG UP TO 5MB
              </p>

            </div>

          </div>

          {/* RIGHT FORM AREA */}
          <div className="p-12 space-y-6">

            {/* Item Name */}
            <div>
              <label className="block mb-2 text-sm text-[#8F9BB3]">
                Item name
              </label>
              <input
                className="w-full bg-[#1E2433] border border-[#2C3245] rounded-xl p-4 focus:outline-none focus:border-[#D4AF37]"
                placeholder="Example. Infocus"
              />
            </div>

            {/* Category & Quantity */}
            <div className="grid grid-cols-2 gap-6">

              <div>
                <label className="block mb-2 text-sm text-[#8F9BB3]">
                  Category
                </label>
                <input
                  className="w-full bg-[#1E2433] border border-[#2C3245] rounded-xl p-4 focus:outline-none focus:border-[#D4AF37]"
                  placeholder="Select Category"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-[#8F9BB3]">
                  Total Quantity
                </label>
                <input
                  className="w-full bg-[#1E2433] border border-[#2C3245] rounded-xl p-4 focus:outline-none focus:border-[#D4AF37]"
                  placeholder="Example. 12"
                />
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="block mb-2 text-sm text-[#8F9BB3]">
                Description
              </label>
              <textarea
                className="w-full bg-[#1E2433] border border-[#2C3245] rounded-xl p-4 h-32 focus:outline-none focus:border-[#D4AF37]"
                placeholder="fill the description of the item here..."
              />
            </div>

          </div>

        </div>

        {/* BOTTOM BUTTON AREA */}
        <div className="border-t border-[#2C3245] px-12 py-8 flex justify-end gap-8 bg-[#222736]">

          <button className="text-[#8F9BB3] font-medium">
            Cancel
          </button>

          <button className="px-10 py-3 rounded-xl bg-[#D4AF37] text-black font-semibold shadow-[0_0_25px_rgba(212,175,55,0.45)] hover:scale-105 transition">
            Save Item
          </button>

        </div>

      </div>

    </div>
  )
}