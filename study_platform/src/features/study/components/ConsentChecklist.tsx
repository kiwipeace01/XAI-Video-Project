import { useMemo, useState } from 'react'
import {
    Alert,
    Button, Card,
    Checkbox,
    Stack,
    Text,
    Title,
} from '@mantine/core'
import { IconInfoCircle } from '@tabler/icons-react'
import { Link } from '@tanstack/react-router'
import {
  consentSections,
  consentStudyTitle,
  consentStudyMeta,
} from '../config/consentContent'

export function ConsentChecklist() {
  const [hasReachedBottom, setHasReachedBottom] = useState(false)
  const [hasConsented, setHasConsented] = useState(false)

  const scrollHint = useMemo(() => {
    return hasReachedBottom
      ? 'You can now confirm consent.'
      : 'Scroll to the bottom of the consent document to enable consent.'
  }, [hasReachedBottom])

  return (
    <Stack gap="lg">
      <div
        className="consent-document-scroll"
        onScroll={(event) => {
          const target = event.currentTarget
          const atBottom =
            target.scrollTop + target.clientHeight >= target.scrollHeight - 8

          if (atBottom) {
            setHasReachedBottom(true)
          }
        }}
      >
          <Card>
        <Stack gap="lg">
          <div>
            <Title order={3} mt={10}>
              {consentStudyTitle}
            </Title>
            <Stack gap={2} mt="sm">
              {consentStudyMeta.map((line) => (
                <Text key={line} size="sm" c="dimmed">
                  {line}
                </Text>
              ))}
            </Stack>
          </div>

          {consentSections.map((section) => (
            <section key={section.title}>
              <Title order={4}>{section.title}</Title>
              <Stack gap="sm" mt="sm">
                {section.paragraphs.map((paragraph) => (
                  <Text key={paragraph}>{paragraph}</Text>
                ))}
                {section.bullets ? (
                  <ul className="consent-bullets">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Text component="span">{bullet}</Text>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Stack>
            </section>
          ))}
        </Stack>
          </Card>
      </div>

      <Alert
        color={hasReachedBottom ? 'blue' : 'yellow'}
        variant="light"
        icon={<IconInfoCircle size={16} />}
      >
        {scrollHint}
      </Alert>

      <Checkbox
        checked={hasConsented}
        disabled={!hasReachedBottom}
        onChange={(event) => setHasConsented(event.currentTarget.checked)}
        label="Yes, I consent to participating in this research study"
      />

      <Button component={Link} to="/instructions" disabled={!hasConsented}>
        Agree and continue
      </Button>
    </Stack>
  )
}
