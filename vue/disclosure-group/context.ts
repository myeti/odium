import type { InjectionKey, Ref } from 'vue'

// Provided by an `exclusive` DisclosureGroup: the shared <details name>.
export const disclosureGroupKey: InjectionKey<Readonly<Ref<string | undefined>>> = Symbol('OdDisclosureGroup')
