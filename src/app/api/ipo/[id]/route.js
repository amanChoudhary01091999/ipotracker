import { NextResponse } from "next/server"

// Get specific IPO by ID
export async function GET(params) {
  try {
    const id = Number.parseInt(params.id)

    // Mock data - replace with actual NSE API integration
    const mockIPO = {
      id: id,
      name: "Sample IPO Company",
      category: "Mainboard",
      gmp: 25,
      gmpPercentage: 8.33,
      fireRating: "🔥🔥",
      subscription: "1.8x",
      gmpRange: { low: 20, high: 30 },
      price: 300,
      ipoSize: "250 Cr Shares",
      lot: 100,
      openDate: "2024-08-24",
      closeDate: "2024-08-26",
      boaDate: "2024-08-27",
      listingDate: "2024-08-28",
      status: "open",
      details: {
        companyDescription: "Leading technology company...",
        financials: {
          revenue: "1000 Cr",
          profit: "150 Cr",
          marketCap: "5000 Cr",
        },
      },
    }

    return NextResponse.json({
      success: true,
      data: mockIPO,
    })
  } catch (error) {
    console.error("IPO Detail API Error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch IPO details" }, { status: 500 })
  }
}
