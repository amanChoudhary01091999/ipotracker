"use client"
import { Badge } from "@chakra-ui/react"

export default function StatusBadge({ status }) {
  const getStatusConfig = (status) => {
    const configs = {
      upcoming: { colorScheme: "yellow", label: "Upcoming" },
      open: { colorScheme: "green", label: "Open" },
      closing: { colorScheme: "orange", label: "Closing Today" },
      closed: { colorScheme: "blue", label: "Closed" },
      listed: { colorScheme: "teal", label: "Listed" },
    }
    return configs[status] || { colorScheme: "gray", label: status }
  }

  const config = getStatusConfig(status)

  return (
    <Badge colorScheme={config.colorScheme} variant="solid" borderRadius="full" px={2} py={1} fontSize="xs">
      {config.label}
    </Badge>
  )
}
