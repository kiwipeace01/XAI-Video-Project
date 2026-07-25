import { FormEvent } from 'react';
import { Box, Button } from '@chakra-ui/react';
import { Section } from '../components/Section';
import { MturkParams } from '../types/study';

type ReviewSubmitPageProps = {
  completionCode: string;
  mturk: MturkParams;
  onBack: () => void;
  onDownload: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  submitUrl: string;
};

export function ReviewSubmitPage({
  completionCode,
  mturk,
  onBack,
  onDownload,
  onSubmit,
  submitUrl,
}: ReviewSubmitPageProps) {
  return (
    <Section title="Review and Submit">
      <Box className="summary-grid">
        <SummaryItem label="Worker ID" value={mturk.workerId || 'Not provided'} />
        <SummaryItem label="Assignment ID" value={mturk.assignmentId || 'Not provided'} />
        <SummaryItem label="Completion code" value={completionCode} />
      </Box>

      <form onSubmit={onSubmit}>
        <Box className="actions split">
          <Button className="secondary" onClick={onBack} type="button">
            Back
          </Button>
          <Box className="submit-actions">
            <Button className="secondary" onClick={onDownload} type="button">
              Download JSON
            </Button>
            <Button type="submit">{submitUrl ? 'Submit to MTurk' : 'Finish Locally'}</Button>
          </Box>
        </Box>
      </form>
    </Section>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <Box className="summary-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </Box>
  );
}
