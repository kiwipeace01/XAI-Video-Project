import { ReactNode } from 'react';
import { Box, Heading } from '@chakra-ui/react';

export function Section({ children, title }: { children: ReactNode; title: string }) {
  return (
    <Box className="section" bg="blue.50" borderRadius="md">
      <Heading as="h2" mb={4} size="xl">
        {title}
      </Heading>
      {children}
    </Box>
  );
}
