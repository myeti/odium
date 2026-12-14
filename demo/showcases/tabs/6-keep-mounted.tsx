import { Field, StringInput, Tab, Tabs } from '@odium-ui/react'

export default function KeepMounted() {
  return (
    <Tabs keepMounted label="Message">
      <Tab name="write" title="Write">
        <Field label="Subject">
          <StringInput placeholder="Type, switch tabs, come back" />
        </Field>
      </Tab>
      <Tab name="preview" title="Preview">
        <p>The draft is kept while you look here.</p>
      </Tab>
    </Tabs>
  )
}
