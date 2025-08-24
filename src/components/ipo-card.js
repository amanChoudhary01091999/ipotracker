"use client"
import { Box, HStack, VStack, Text, Badge, Grid, GridItem } from "@chakra-ui/react"
import StatusBadge from "./status-badge"

export default function IPOCard({ ipo }) {
  const cardBg = "white"
  const borderColor = "gray.200"
  const textColor = "gray.700"

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    })
  }

  return (
    <Box
      bg={cardBg}
      borderWidth="1px"
      borderColor={borderColor}
      borderRadius="lg"
      p={6}
      shadow="sm"
      _hover={{ shadow: "md", transform: "translateY(-2px)" }}
      transition="all 0.2s"
    >
      <Grid templateColumns="repeat(12, 1fr)" gap={4} alignItems="center">
        {/* Company Name */}
        <GridItem colSpan={{ base: 12, md: 3 }}>
          <VStack align="start" spacing={1}>
            <Text fontWeight="bold" fontSize="lg">
              {ipo.name}
            </Text>
            <HStack>
              <Badge colorScheme="blue" variant="subtle">
                {ipo.category}
              </Badge>
              <StatusBadge status={ipo.status} />
            </HStack>
          </VStack>
        </GridItem>

        {/* GMP */}
        <GridItem colSpan={{ base: 6, md: 1 }}>
          <VStack align="start" spacing={1}>
            <Text fontSize="xs" color={textColor} fontWeight="medium">
              GMP
            </Text>
            <Text fontWeight="bold" color={ipo.gmp > 0 ? "green.500" : "red.500"}>
              {formatCurrency(ipo.gmp)}
            </Text>
          </VStack>
        </GridItem>

        {/* Fire Rating */}
        <GridItem colSpan={{ base: 6, md: 1 }}>
          <VStack align="start" spacing={1}>
            <Text fontSize="xs" color={textColor} fontWeight="medium">
              Rating
            </Text>
            <Text fontWeight="bold">{"🔥".repeat(ipo.fireRating)}</Text>
          </VStack>
        </GridItem>

        {/* Price */}
        <GridItem colSpan={{ base: 6, md: 1 }}>
          <VStack align="start" spacing={1}>
            <Text fontSize="xs" color={textColor} fontWeight="medium">
              Price
            </Text>
            <Text fontWeight="bold">{formatCurrency(ipo.price)}</Text>
          </VStack>
        </GridItem>

        {/* IPO Size */}
        <GridItem colSpan={{ base: 6, md: 2 }}>
          <VStack align="start" spacing={1}>
            <Text fontSize="xs" color={textColor} fontWeight="medium">
              IPO Size
            </Text>
            <Text fontWeight="bold">{ipo.size}</Text>
          </VStack>
        </GridItem>

        {/* Lot Size */}
        <GridItem colSpan={{ base: 6, md: 1 }}>
          <VStack align="start" spacing={1}>
            <Text fontSize="xs" color={textColor} fontWeight="medium">
              Lot
            </Text>
            <Text fontWeight="bold">{ipo.lot}</Text>
          </VStack>
        </GridItem>

        {/* Dates */}
        <GridItem colSpan={{ base: 12, md: 3 }}>
          <HStack spacing={4}>
            <VStack align="start" spacing={1}>
              <Text fontSize="xs" color={textColor} fontWeight="medium">
                Open
              </Text>
              <Text fontWeight="bold">{formatDate(ipo.openDate)}</Text>
            </VStack>
            <VStack align="start" spacing={1}>
              <Text fontSize="xs" color={textColor} fontWeight="medium">
                Close
              </Text>
              <Text fontWeight="bold">{formatDate(ipo.closeDate)}</Text>
            </VStack>
            {ipo.listingDate && (
              <VStack align="start" spacing={1}>
                <Text fontSize="xs" color={textColor} fontWeight="medium">
                  Listing
                </Text>
                <Text fontWeight="bold">{formatDate(ipo.listingDate)}</Text>
              </VStack>
            )}
          </HStack>
        </GridItem>
      </Grid>
    </Box>
  )
}
