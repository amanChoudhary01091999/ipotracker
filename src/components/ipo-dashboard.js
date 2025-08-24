"use client"
import { useState, useEffect } from "react"
import { Box, Container, Heading, VStack, HStack, Text, Spinner, Alert } from "@chakra-ui/react"
import FilterTabs from "./filter-tabs"
// import SearchBar from "./search-bar"
import IPOCard from "./ipo-card"
// import SearchBar from "./search-bar"

export default function IPODashboard() {
  const [mounted, setMounted] = useState(false)
  const [ipos, setIpos] = useState([])
  const [filteredIpos, setFilteredIpos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const bgColor = "gray.50"
  const cardBg = "white"

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      fetchIPOData()
    }
  }, [mounted])

  const fetchIPOData = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/ipo")
      if (!response.ok) throw new Error("Failed to fetch IPO data")
      const data = await response.json()
    console.log({data})
      setIpos(data.data)
      setFilteredIpos(data.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filterIPOs = () => {
    let filtered = ipos

    // Filter by category
    if (activeFilter !== "all") {
      filtered = filtered.filter((ipo) => ipo.category === activeFilter || ipo.status === activeFilter)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((ipo) => ipo.name.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    setFilteredIpos(filtered)
  }

  if (!mounted) {
    return null
  }

  if (loading) {
    return (
      <Box minH="100vh" bg="gray.50" display="flex" alignItems="center" justifyContent="center">
        <VStack spacing={4}>
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text>Loading IPO data...</Text>
        </VStack>
      </Box>
    )
  }

  if (error) {
    return (
      <Box minH="100vh" bg="gray.50" p={8}>
        <Container maxW="container.xl">
          <Alert status="error" borderRadius="md">
            Error loading IPO data: {error}
          </Alert>
        </Container>
      </Box>
    )
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="container.xl" py={8}>
        <VStack spacing={8} align="stretch">
          {/* Header */}
          <VStack spacing={2} textAlign="center">
            <Heading size="2xl" color="blue.700">
              Live IPO GMP
            </Heading>
            <Text color="gray.600" fontSize="lg">
              Track Grey Market Premium for upcoming and current IPOs
            </Text>
          </VStack>

          {/* Filters and Search */}
          <VStack spacing={6} align="stretch">
            <FilterTabs activeFilter={activeFilter} onFilterChange={setActiveFilter} />
            {/* <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} /> */}
          </VStack>

          {/* IPO Cards */}
          <Box>
            <HStack justify="space-between" mb={6}>
              <Heading size="lg">Current IPO GMP</Heading>
              <Text color="gray.600">Total Records: {filteredIpos.length}</Text>
            </HStack>

            {filteredIpos.length === 0 ? (
              <Box textAlign="center" py={12}>
                <Text fontSize="lg" color="gray.500">
                  No IPOs found matching your criteria
                </Text>
              </Box>
            ) : (
              <VStack spacing={4} align="stretch">
                {filteredIpos.map((ipo) => (
                  <IPOCard key={ipo.id} ipo={ipo} />
                ))}
              </VStack>
            )}
          </Box>
        </VStack>
      </Container>
    </Box>
  )
}
