import type { InjectionKey, Ref } from 'vue'

export const mainMenuKey: InjectionKey<{ retracted: Readonly<Ref<boolean>>; expand: () => void }> = Symbol('OdMainMenu')
