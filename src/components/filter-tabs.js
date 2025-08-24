"use client"
import { HStack, Button, Badge } from "@chakra-ui/react"

const filterOptions = [
  { key: "all", label: "All", count: 0 },
  { key: "sme", label: "SME", count: 0 },
  { key: "mainboard", label: "Mainboard", count: 0 },
  { key: "upcoming", label: "Upcoming IPOs", count: 0 },
  { key: "open", label: "Open", count: 0 },
  { key: "closing", label: "Closing Today", count: 0 },
  { key: "closed", label: "Close", count: 0 },
  { key: "listed", label: "Listed", count: 0 },
]

export default function FilterTabs({ activeFilter, onFilterChange }) {
  const activeBg = "blue.500"
  const activeColor = "white"
  const inactiveBg = "gray.100"
  const inactiveColor = "gray.700"

  const getBadgeColor = (key) => {
    const colors = {
      upcoming: "yellow",
      open: "green",
      closing: "orange",
      closed: "blue",
      listed: "teal",
    }
    return colors[key] || "gray"
  }

  return (
    <HStack spacing={2} wrap="wrap" justify="center">
      {filterOptions.map((option) => (
        <Button
          key={option.key}
          size="sm"
          variant="solid"
          bg={activeFilter === option.key ? activeBg : inactiveBg}
          color={activeFilter === option.key ? activeColor : inactiveColor}
          _hover={{
            bg: activeFilter === option.key ? activeBg : "gray.200",
          }}
          onClick={() => onFilterChange(option.key)}
          rightIcon={
            option.key !== "all" ? (
              <Badge
                colorScheme={getBadgeColor(option.key)}
                variant="solid"
                borderRadius="full"
                px={2}
                py={1}
                fontSize="xs"
              >
                {option.count}
              </Badge>
            ) : null
          }
        >
          {option.label}
        </Button>
      ))}
    </HStack>
  )
}
