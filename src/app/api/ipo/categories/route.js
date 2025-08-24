import { NextResponse } from "next/server"

// Get IPO categories with counts
export async function GET() {
  try {
    // Mock data - replace with actual NSE API integration
    const categories = [
      { name: "All", count: 35, color: "gray" },
      { name: "SME", count: 12, color: "blue" },
      { name: "Mainboard", count: 18, color: "green" },
      { name: "Upcoming IPOs", count: 8, color: "orange" },
      { name: "Open", count: 5, color: "emerald" },
      { name: "Closing Today", count: 3, color: "red" },
      { name: "Close", count: 15, color: "purple" },
      { name: "Listed", count: 4, color: "cyan" },
    ]

    return NextResponse.json({
      success: true,
      data: categories,
    })
  } catch (error) {
    console.error("Categories API Error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch categories" }, { status: 500 })
  }
}
