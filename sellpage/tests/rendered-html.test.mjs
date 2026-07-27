import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

test("landing page includes the core conversion content", async () => {
  const page = await readFile(new URL("app/page.tsx", projectRoot), "utf8");

  assert.match(page, /Khớp đơn\. Rõ tiền\./);
  assert.match(page, /Thấy lãi\./);
  assert.match(page, /Đăng ký pilot/);
  assert.match(page, /Giao diện minh họa/);
  assert.match(page, /Một mã\. Một luồng\./);
  assert.match(page, /\/api\/early-access/);
  assert.match(page, /id="dang-ky"/);
  assert.match(page, /window\.location\.assign\("\/cam-on"\)/);
});

test("starter preview content is fully removed", async () => {
  const page = await readFile(new URL("app/page.tsx", projectRoot), "utf8");
  const layout = await readFile(new URL("app/layout.tsx", projectRoot), "utf8");
  const packageJson = await readFile(new URL("package.json", projectRoot), "utf8");

  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

test("early-access form uses durable D1 storage", async () => {
  const route = await readFile(
    new URL("app/api/early-access/route.ts", projectRoot),
    "utf8",
  );
  const hosting = JSON.parse(
    await readFile(new URL(".openai/hosting.json", projectRoot), "utf8"),
  );

  assert.equal(hosting.d1, "DB");
  assert.match(route, /early_access_signups/);
  assert.match(route, /UNIQUE constraint failed/);
  assert.match(route, /status: 409/);
});

test("brand kit and sitemap routes are implemented", async () => {
  const css = await readFile(new URL("app/globals.css", projectRoot), "utf8");
  const thankYou = await readFile(
    new URL("app/cam-on/page.tsx", projectRoot),
    "utf8",
  );
  const privacy = await readFile(
    new URL("app/chinh-sach-bao-mat/page.tsx", projectRoot),
    "utf8",
  );
  const terms = await readFile(
    new URL("app/dieu-khoan-su-dung/page.tsx", projectRoot),
    "utf8",
  );

  assert.match(css, /--blue:\s*#f05a28/i);
  assert.match(css, /--navy:\s*#0b2545/i);
  assert.match(thankYou, /robots:\s*\{/);
  assert.match(thankYou, /index:\s*false/);
  assert.match(privacy, /Chính sách bảo mật/);
  assert.match(terms, /Điều khoản sử dụng/);
});

test("social preview uses the project asset and request host", async () => {
  const layout = await readFile(new URL("app/layout.tsx", projectRoot), "utf8");

  assert.match(layout, /x-forwarded-host/);
  assert.match(layout, /new URL\("\/og\.png", baseUrl\)/);
  assert.match(layout, /summary_large_image/);
});

test("pricing page follows the confirmed content boundaries", async () => {
  const page = await readFile(
    new URL("app/bang-gia/page.tsx", projectRoot),
    "utf8",
  );
  const home = await readFile(new URL("app/page.tsx", projectRoot), "utf8");

  assert.match(home, /href="\/bang-gia"/);
  assert.match(page, /Standard/);
  assert.match(page, /Pro Max/);
  assert.match(page, /Chưa công bố/);
  assert.match(page, /không phải cam kết tiết kiệm/);
  assert.doesNotMatch(page, /\d{3}\.000đ/);
});
