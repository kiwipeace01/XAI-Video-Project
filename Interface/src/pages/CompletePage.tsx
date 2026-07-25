import { Section } from '../components/Section';

export function CompletePage({ completionCode }: { completionCode: string }) {
  return (
    <Section title="Complete">
      <p>Your completion code is:</p>
      <output className="completion-code">{completionCode}</output>
      <p className="muted">
        If the MTurk submission did not redirect automatically, enter this code on the HIT page and contact the
        requester with your Worker ID.
      </p>
    </Section>
  );
}
