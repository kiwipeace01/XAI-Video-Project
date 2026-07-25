import { Box, Button, Flex, Text } from '@chakra-ui/react';

type AiResponseDisclosureProps = {
  disabled: boolean;
  isOpen: boolean;
  onToggle: () => void;
  response: string;
};

export function AiResponseDisclosure({ disabled, isOpen, onToggle, response }: AiResponseDisclosureProps) {
  return (
    <Box as="section" className={disabled ? 'ai-disclosure disabled' : 'ai-disclosure'}>
      <Button disabled={disabled} onClick={onToggle} type="button" width="100%">
        <Flex justify="space-between" width="100%">
          <Text>AI Response</Text>
          <Text>{isOpen ? '−' : '+'}</Text>
        </Flex>
      </Button>
      {isOpen && (
        <Box className="ai-response">
          <Text>{response}</Text>
        </Box>
      )}
    </Box>
  );
}
