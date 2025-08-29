import { test, expect } from '@playwright/test';

test.describe('SSAFY AI Chatbot E2E Test', () => {
  const BASE_URL = 'http://localhost:5173';

  test('should navigate to pages from navbar', async ({ page }) => {
    await page.goto(BASE_URL);

    // Check for SSAFY logo and navigate to landing page
    await page.getByRole('link', { name: /ssafy/i }).click();
    await expect(page).toHaveURL(`${BASE_URL}/`);

    // Navigate to Chat page
    await page.getByRole('button', { name: '채팅' }).click();
    await expect(page).toHaveURL(`${BASE_URL}/chat`);

    // Navigate to Login page
    await page.getByRole('button', { name: '로그인' }).click();
    await expect(page).toHaveURL(`${BASE_URL}/login`);

    // Navigate to Register page
    await page.getByRole('button', { name: '회원가입' }).click();
    await expect(page).toHaveURL(`${BASE_URL}/register`);
  });

  test('should send and receive a chat message', async ({ page }) => {
    await page.goto(`${BASE_URL}/chat`);

    const chatInput = page.getByPlaceholder('프롬프트를 입력하세요...');
    const sendMessage = '안녕하세요!';

    // Type a message and send
    await chatInput.fill(sendMessage);
    await page.getByRole('button', { name: '전송' }).click();

    // Check if the sent message is displayed
    const userMessage = page.locator('.message-bubble.user').last();
    await expect(userMessage).toBeVisible();
    await expect(userMessage.locator('p')).toHaveText(sendMessage);

    // Check if the bot's response is displayed (with a timeout)
    const botMessage = page.locator('.message-bubble.bot').last();
    await expect(botMessage).toBeVisible({ timeout: 10000 }); // Wait up to 10s for API response
    await expect(botMessage.locator('p')).not.toBeEmpty();
  });
});
