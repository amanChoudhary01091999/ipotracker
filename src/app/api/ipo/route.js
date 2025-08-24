import { NextResponse } from "next/server"

// Mock IPO data structure - replace with actual NSE API integration
const mockIPOData = [
  {
    id: 1,
    name: "Intraprime Logistics",
    category: "SME",
    gmp: 0,
    gmpPercentage: 0.0,
    fireRating: "🔥",
    subscription: "0.1x",
    gmpRange: { low: 0, high: 1 },
    price: 24,
    ipoSize: "0.40 Cr Shares",
    lot: 6000,
    openDate: "2024-08-24",
    closeDate: "2024-08-26",
    boaDate: "2024-08-27",
    listingDate: "2024-08-28",
    status: "open",
  },
  {
    id: 2,
    name: "Amanta Healthcare",
    category: "SME",
    gmp: 0,
    gmpPercentage: 0.0,
    fireRating: "🔥",
    subscription: "0.1x",
    gmpRange: { low: 0, high: 1 },
    price: 100,
    ipoSize: "1.00 Cr Shares",
    lot: 1500,
    openDate: "2024-09-01",
    closeDate: "2024-09-03",
    boaDate: "2024-09-04",
    listingDate: "2024-09-08",
    status: "upcoming",
  },
  {
    id: 3,
    name: "Tech Innovations Ltd",
    category: "Mainboard",
    gmp: 45,
    gmpPercentage: 15.5,
    fireRating: "🔥🔥🔥",
    subscription: "2.5x",
    gmpRange: { low: 40, high: 50 },
    price: 290,
    ipoSize: "500 Cr Shares",
    lot: 50,
    openDate: "2024-08-20",
    closeDate: "2024-08-22",
    boaDate: "2024-08-23",
    listingDate: "2024-08-26",
    status: "closed",
  },
]

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const status = searchParams.get("status")
    const search = searchParams.get("search")

    let filteredData = mockIPOData

    // Filter by category
    if (category && category !== "all") {
      filteredData = filteredData.filter((ipo) => ipo.category.toLowerCase() === category.toLowerCase())
    }

    // Filter by status
    if (status && status !== "all") {
      filteredData = filteredData.filter((ipo) => ipo.status.toLowerCase() === status.toLowerCase())
    }

    // Filter by search term
    if (search) {
      filteredData = filteredData.filter((ipo) => ipo.name.toLowerCase().includes(search.toLowerCase()))
    }

    return NextResponse.json({
      success: true,
      data: filteredData,
      total: filteredData.length,
    })
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch IPO data" }, { status: 500 })
  }
}

// POST endpoint for future use (adding new IPO data)
export async function POST(request) {
  try {
    const body = await request.json()

    // Here you would integrate with NSE API or database
    // For now, just return success

    return NextResponse.json({
      success: true,
      message: "IPO data received",
      data: body,
    })
  } catch (error) {
    console.error("POST API Error:", error)
    return NextResponse.json({ success: false, error: "Failed to process IPO data" }, { status: 500 })
  }
}
