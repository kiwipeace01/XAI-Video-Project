import { Box, Button, Checkbox, Text } from '@chakra-ui/react';
import { Section } from '../components/Section';

type ConsentPageProps = {
  consent: boolean;
  isPreview: boolean;
  onConsentChange: (value: boolean) => void;
  onContinue: () => void;
};

export function ConsentPage({ consent, isPreview, onConsentChange, onContinue }: ConsentPageProps) {
  return (
    <Section title="Consent">
      <Checkbox.Root checked={consent} className="check-row" onCheckedChange={(event) => onConsentChange(Boolean(event.checked))}>
        <Checkbox.HiddenInput />
        <Checkbox.Control />
        <Checkbox.Label>I am at least 18 years old and consent to participate in this study.</Checkbox.Label>
      </Checkbox.Root>
      <Box className="actions">
        <Button disabled={!consent || isPreview} onClick={onContinue} type="button">
          Continue
        </Button>
      </Box>
      {isPreview && <Text className="muted">Accept the HIT to continue.</Text>}
    </Section>
  );
}
