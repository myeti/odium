<script lang="ts">
export const meta = {
  title: 'Your words, your language',
  description:
    'Every text can be replaced with labels (any subset): the field labels, the buttons, their busy state, “or”. The title and the subtitle are props.',
  bare: true,
}
</script>

<script setup lang="ts">
import { LoginBox } from '@odium-ui/vue'
</script>

<template>
  <LoginBox
    :level="4"
    title="Connexion"
    subtitle="Ravi de vous revoir."
    remember
    forgot-to="/magic-link"
    :labels="{
      email: 'Adresse e-mail',
      password: 'Mot de passe',
      reveal: 'Afficher le mot de passe',
      remember: 'Rester connecté',
      forgot: 'Mot de passe oublié ?',
      submit: 'Se connecter',
      submitting: 'Connexion…',
    }"
  >
    <template #footer>Pas encore de compte ? <RouterLink to="/sign-up">Créer un compte</RouterLink></template>
  </LoginBox>
</template>
