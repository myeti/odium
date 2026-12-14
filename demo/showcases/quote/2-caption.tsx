import { Quote } from '@odium-ui/react'

export default function Caption() {
  return (
    <>
      <Quote author="Grace Hopper">The most dangerous phrase in the language is "We've always done it this way."</Quote>
      <Quote source="Design guidelines" cite="https://example.com/guidelines">
        Never use color alone to convey a meaning.
      </Quote>
      <Quote>Ship small, ship often.</Quote>
    </>
  )
}
