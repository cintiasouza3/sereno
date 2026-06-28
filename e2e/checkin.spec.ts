import { test, expect } from '@playwright/test'

test('faz um check-in e vê o painel', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('sereno.profile', JSON.stringify({
      userId: 'e2e', nome: 'Ana', whatsapp: '+5511999999999',
      consentLgpd: true, consentContato: false, consentPersonalizacao: false,
      createdAt: new Date().toISOString(),
    }))
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Ana/ })).toBeVisible()

  await page.getByRole('link', { name: /Fazer meu check-in/i }).click()
  await expect(page.getByRole('heading', { name: /Como você está agora/i })).toBeVisible()

  await page.getByRole('radio', { name: 'Bem' }).click()
  await page.getByRole('button', { name: 'Trabalho' }).click()
  await page.getByRole('button', { name: /Salvar check-in/i }).click()

  // Voltou ao painel
  await expect(page.getByRole('heading', { name: /Ana/ })).toBeVisible()
})
