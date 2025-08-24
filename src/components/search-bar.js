"use client"
import { HStack, Input, Button, InputGroup } from "@chakra-ui/react"
import { SearchIcon } from "@chakra-ui/icons"

export default function SearchBar({ searchTerm, onSearchChange }) {
  const inputBg ="white"
  const borderColor ="grey.200"

  const handleClear = () => {
    onSearchChange("")
  }

  return (
    <HStack spacing={4} maxW="md" mx="auto">
      <InputGroup>
        
          <SearchIcon color="gray.400" />
        
        <Input
          placeholder="Search IPOs..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          bg={inputBg}
          borderColor={borderColor}
          _focus={{
            borderColor: "brand.500",
            boxShadow: "0 0 0 1px var(--chakra-colors-brand-500)",
          }}
        />
      </InputGroup>
      <Button colorScheme="green" variant="solid" size="md" onClick={() => onSearchChange(searchTerm)}>
        Search
      </Button>
      <Button colorScheme="red" variant="outline" size="md" onClick={handleClear}>
        Clear Search
      </Button>
    </HStack>
  )
}
