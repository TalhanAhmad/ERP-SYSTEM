import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { financeFixture } from "./finance-fixture";

test("reset filters restores the default register, clears unsaved fields and preserves the underlying draft", async ({
  page,
}) => {
  test.setTimeout(120000);
  const fixture = await financeFixture(
    page,
    String(test.info().project.use.baseURL),
    "e2e.finance.filters",
  );
  const reference = "RESET." + crypto.randomUUID().slice(0, 8).toUpperCase();
  let draft: { id: string; version: number } | undefined;
  try {
    const before = (
      await fixture.sql.query(
        'SELECT count(*)::int AS n FROM "FinanceJournalEntry"',
      )
    ).rows[0].n;
    const debit = await fixture.create(
      "accounts",
      fixture.accountBody(reference + ".DR"),
    );
    const credit = await fixture.create(
      "accounts",
      fixture.accountBody(reference + ".CR", {
        type: "LIABILITY",
        normalSide: "CREDIT",
        reportGroup: "CURRENT_LIABILITIES",
      }),
    );
    const period = await fixture.historicalPeriod(reference + " period");
    draft = await fixture.create("journals", {
      reference,
      description: "Synthetic unposted register recovery fixture",
      evidence: "Dedicated browser-test fixture only",
      postingDate: period.start,
      lines: [
        {
          accountId: debit.id,
          description: "Synthetic debit",
          debit: "0.01",
          credit: "0.00",
        },
        {
          accountId: credit.id,
          description: "Synthetic credit",
          debit: "0.00",
          credit: "0.01",
        },
      ],
      reason: "Verify view reset without posting financial entries",
    });
    await page.goto("/finance/journals?q=" + reference);
    const register = page.getByRole("region", {
      name: "Journal register",
      exact: true,
    });
    await expect(
      register.getByRole("link", { name: reference, exact: true }),
    ).toBeVisible();
    await register.getByLabel("Search journals").fill("NO-MATCH-" + reference);
    await register.getByLabel("Journal state").selectOption("DRAFT");
    await register.getByLabel("From posting date").fill(period.start);
    await register.getByLabel("To posting date").fill(period.end);
    await register.getByLabel("Journal order").selectOption("reference");
    await register.getByLabel("Rows per page").selectOption("50");
    await register
      .getByRole("button", { name: "Apply journal filters" })
      .click();
    await expect(
      register.getByText(/No records match this view/),
    ).toBeVisible();
    await page.goto(page.url() + "&page=2");
    await register.getByLabel("Search journals").fill("Unsaved field edit");
    await page.setViewportSize({ width: 360, height: 800 });
    const reset = register.getByRole("link", {
      name: "Reset filters",
      exact: true,
    });
    await expect(reset).toHaveAttribute("href", "/finance/journals");
    await reset.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/finance\/journals$/);
    await expect(register.getByLabel("Search journals")).toHaveValue("");
    await expect(register.getByLabel("Journal state")).toHaveValue("ALL");
    await expect(register.getByLabel("From posting date")).toHaveValue("");
    await expect(register.getByLabel("To posting date")).toHaveValue("");
    await expect(register.getByLabel("Journal order")).toHaveValue("date_desc");
    await expect(register.getByLabel("Rows per page")).toHaveValue("25");
    await expect(register.getByText(/Page 1 of/)).toBeVisible();
    expect(await register.getByRole("row").count()).toBeGreaterThan(1);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze()
      ).violations,
    ).toEqual([]);
    const detail = await page.request.get(
      "/api/v1/finance/journals/" + draft.id,
    );
    expect(detail.status()).toBe(200);
    expect((await detail.json()).data.item).toMatchObject({
      id: draft.id,
      reference,
      state: "DRAFT",
    });
    expect(
      (
        await fixture.sql.query(
          'SELECT count(*)::int AS n FROM "FinanceJournalEntry"',
        )
      ).rows[0].n,
    ).toBe(before);
  } finally {
    try {
      if (draft)
        await fixture.create("journals/" + draft.id + "/void", {
          expectedVersion: draft.version,
          reason: "Retain unposted filter-reset fixture as voided",
        });
    } finally {
      await fixture.close();
    }
  }
});
