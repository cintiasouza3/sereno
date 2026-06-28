import { test, expect } from '@playwright/test'

test('fluxo de onboarding até a captura de lead', async ({ page }) => {
  await page.goto('/onboarding')
  await expect(page.getByRole('heading', { name: /Respire/i })).toBeVisible()
  await page.getByRole('button', { name: /Começar/i }).click()

  // Consentimento: botão desabilitado até marcar o obrigatório
  const continuar = page.getByRole('button', { name: /Continuar/i })
  await expect(continuar).toBeDisabled()
  await page.getByRole('checkbox').first().check()
  await continuar.click()

  // Captura de lead
  await page.getByLabel('Seu nome').fill('Ana Teste')
  await page.getByLabel('Seu WhatsApp').fill('(11) 98765-4321')
  await page.getByRole('button', { name: /Continuar/i }).click()

  // Chega no passo de instalação (requer Supabase real + auth anônima habilitada)
  await expect(page.getByRole('heading', { name: /Deixe o Sereno pertinho/i })).toBeVisible()
})
