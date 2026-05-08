<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import { useSeo } from '@/composables/useSeo'
import { useCurrentLocale } from '@/lib/utils'

const { t } = useI18n()
const locale = useCurrentLocale()

const status = ref<'idle' | 'success' | 'error'>('idle')

const validationSchema = computed(() =>
  toTypedSchema(
    z.object({
      name: z.string().min(2, t('contact.errors.name')),
      email: z.string().email(t('contact.errors.email')),
      subject: z.string().min(2, t('contact.errors.subject')),
      message: z.string().min(10, t('contact.errors.message')),
      honeypot: z.string().optional(),
    }),
  ),
)

const { handleSubmit, defineField, errors, isSubmitting, resetForm } = useForm({
  validationSchema,
  initialValues: { name: '', email: '', subject: '', message: '', honeypot: '' },
})

const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')
const [subject, subjectAttrs] = defineField('subject')
const [message, messageAttrs] = defineField('message')
const [honeypot, honeypotAttrs] = defineField('honeypot')

const onSubmit = handleSubmit(async (values) => {
  status.value = 'idle'
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, locale: locale.value }),
    })
    if (!res.ok) throw new Error('send_failed')
    status.value = 'success'
    resetForm()
  } catch {
    status.value = 'error'
  }
})

useSeo({
  title: () => `${t('nav.contact')} — ${t('site.name')}`,
  description: () => t('contact.subtitle'),
})

const inputClass =
  'mt-1.5 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring'
</script>

<template>
  <section class="mx-auto max-w-2xl px-4 py-16 sm:px-6">
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">{{ t('contact.title') }}</h1>
    <p class="text-muted-foreground mt-4 text-lg">{{ t('contact.subtitle') }}</p>

    <div
      v-if="status === 'success'"
      class="border-border bg-muted mt-8 rounded-lg border p-6"
      role="status"
    >
      <h2 class="font-semibold">{{ t('contact.success.title') }}</h2>
      <p class="text-muted-foreground mt-2">{{ t('contact.success.body') }}</p>
    </div>

    <form v-else novalidate class="mt-8 space-y-5" @submit="onSubmit">
      <div>
        <label for="name" class="block text-sm font-medium">{{ t('contact.form.name') }}</label>
        <input
          id="name"
          v-model="name"
          v-bind="nameAttrs"
          type="text"
          autocomplete="name"
          required
          :class="inputClass"
        />
        <p v-if="errors.name" class="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {{ errors.name }}
        </p>
      </div>

      <div>
        <label for="email" class="block text-sm font-medium">{{ t('contact.form.email') }}</label>
        <input
          id="email"
          v-model="email"
          v-bind="emailAttrs"
          type="email"
          autocomplete="email"
          required
          :class="inputClass"
        />
        <p v-if="errors.email" class="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {{ errors.email }}
        </p>
      </div>

      <div>
        <label for="subject" class="block text-sm font-medium">
          {{ t('contact.form.subject') }}
        </label>
        <input
          id="subject"
          v-model="subject"
          v-bind="subjectAttrs"
          type="text"
          required
          :class="inputClass"
        />
        <p v-if="errors.subject" class="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {{ errors.subject }}
        </p>
      </div>

      <div>
        <label for="message" class="block text-sm font-medium">
          {{ t('contact.form.message') }}
        </label>
        <textarea
          id="message"
          v-model="message"
          v-bind="messageAttrs"
          rows="6"
          required
          :class="inputClass"
        />
        <p v-if="errors.message" class="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {{ errors.message }}
        </p>
      </div>

      <div aria-hidden="true" class="hidden">
        <label for="hp">Website</label>
        <input
          id="hp"
          v-model="honeypot"
          v-bind="honeypotAttrs"
          type="text"
          tabindex="-1"
          autocomplete="off"
        />
      </div>

      <button
        type="submit"
        :disabled="isSubmitting"
        class="bg-foreground text-background rounded-md px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {{ isSubmitting ? t('contact.form.sending') : t('contact.form.send') }}
      </button>

      <p
        v-if="status === 'error'"
        role="alert"
        class="mt-2 text-sm text-red-600 dark:text-red-400"
      >
        {{ t('contact.error.body') }}
      </p>
    </form>
  </section>
</template>
