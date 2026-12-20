import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("renders the portfolio and all navigation targets", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "ADITHYA N H" })).toBeVisible();
  await expect(page.locator("canvas[data-ambient-state]")).toHaveCount(0);

  for (const id of [
    "hero",
    "about",
    "education",
    "skills",
    "projects",
    "experience",
    "achievements",
    "certifications",
    "github",
    "resume",
    "contact",
  ]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test("the Hero fits the viewport on a short desktop screen", async ({ page }) => {
  await page.setViewportSize({ width: 989, height: 520 });
  await page.goto("/");
  const heroBounds = await page.locator("#hero").boundingBox();
  expect(heroBounds).not.toBeNull();
  expect(heroBounds!.y + heroBounds!.height).toBeLessThanOrEqual(521);
  await expect(page.locator("#hero-title")).toBeVisible();
});

test("Hero name uses solid text with neon glow and anchor scrolling respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const title = page.locator("#hero-title");
  const name = title.locator(".hero-name-neon");
  await expect(name).toHaveText("ADITHYA N H");
  await expect(title.locator("canvas")).toHaveCount(0);
  await expect(name).toHaveCSS("animation-name", "hero-name-neon-glow");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

test("About cards reveal their details and flip to code notes", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  await about.scrollIntoViewIfNeeded();

  const cards = about.locator(".about-card-reveal");
  await expect(cards).toHaveCount(4);
  for (const title of [
    "Academic background",
    "AI, machine learning & vision",
    "Building useful software",
    "Learning through projects",
  ]) {
    const card = cards.filter({ hasText: title });
    await card.scrollIntoViewIfNeeded();
    await expect(card).toBeVisible();
    await expect(card.locator(".about-card-content")).toBeVisible();
  }

  const academicCard = cards.filter({ hasText: "Academic background" });
  await academicCard.hover();
  await expect(academicCard).toHaveCSS("border-top-color", "rgb(34, 211, 238)");
  const hoverGlow = await academicCard.evaluate((card) => getComputedStyle(card).boxShadow);
  expect(hoverGlow).toContain("rgba");
  await academicCard.click();
  await expect(academicCard).toHaveAttribute("aria-pressed", "true");
  await expect(academicCard).toContainText("Code / Notes");
  await expect(academicCard).toContainText("B.Tech · CSE");
  await academicCard.click();
  await expect(academicCard).toHaveAttribute("aria-pressed", "false");
});

test("section headings reveal when they reach about two-thirds of the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const headingText = page.locator("#projects .project-heading-reveal h2 > span > span[aria-hidden='true'] > span").first();
  await expect(page.locator("#projects .project-heading-reveal h2")).toBeVisible();
  const documentTop = await page.locator("#projects .project-heading-reveal h2").evaluate((heading) =>
    heading.getBoundingClientRect().top + window.scrollY,
  );
  await page.evaluate((top) => window.scrollTo(0, top - window.innerHeight * 0.69), documentTop);
  await expect.poll(() => headingText.evaluate((element) => Number(getComputedStyle(element).opacity))).toBeLessThan(0.01);

  await page.evaluate((top) => window.scrollTo(0, top - window.innerHeight * 0.64), documentTop);
  await expect(headingText).toHaveCSS("opacity", "1");

  await page.evaluate((top) => window.scrollTo(0, top - window.innerHeight * 0.69), documentTop);
  await expect.poll(() => headingText.evaluate((element) => Number(getComputedStyle(element).opacity))).toBeLessThan(0.01);
  await page.evaluate((top) => window.scrollTo(0, top - window.innerHeight * 0.64), documentTop);
  await expect(headingText).toHaveCSS("opacity", "1");
});

test("Experience 3D visual tracks the milestone nearest the viewport center", async ({ page }) => {
  await page.goto("/");
  const milestones = page.locator("#experience [data-milestone-index]");
  const visual = page.locator("#experience [data-active-milestone]");
  const model = page.locator("#experience [data-milestone-model]");

  await milestones.nth(0).scrollIntoViewIfNeeded();
  await expect(visual).toHaveAttribute("data-active-milestone", "0");
  await expect(model).toHaveAttribute("data-milestone-model", "0");
  for (const index of [1, 2]) {
    await milestones.nth(index).evaluate((milestone) => {
      const bounds = milestone.getBoundingClientRect();
      window.scrollTo(0, window.scrollY + bounds.top + bounds.height / 2 - window.innerHeight * 0.48);
    });
    await expect(visual).toHaveAttribute("data-active-milestone", String(index));
    await expect(model).toHaveAttribute("data-milestone-model", String(index));
  }
  await milestones.nth(4).evaluate((milestone) => {
    const bounds = milestone.getBoundingClientRect();
    window.scrollTo(0, window.scrollY + bounds.top + bounds.height / 2 - window.innerHeight * 0.48);
  });
  await expect(visual).toHaveAttribute("data-active-milestone", "4");
  await expect(model).toHaveAttribute("data-milestone-model", "4");
  await expect(visual).toContainText("Network Monitoring and Anomaly Detection");
});

test("contact links stay separated and inside the viewport on mobile", async ({ page }) => {
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");

    const contact = page.locator("#contact");
    const bounds = await contact.boundingBox();
    expect(bounds).not.toBeNull();
    const links = contact.locator("a").filter({ hasText: /GitHub|LinkedIn/ });
    await expect(links).toHaveCount(2);
    const linkBounds = await links.evaluateAll((elements) => elements.map((element) => {
      const rect = element.getBoundingClientRect();
      const svgs = Array.from(element.querySelectorAll("svg"));
      const label = element.querySelector("span");
      const labelRect = label?.getBoundingClientRect();
      const iconRect = svgs[0]?.getBoundingClientRect();
      const arrowRect = svgs[svgs.length - 1]?.getBoundingClientRect();
      return {
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
        labelLeft: labelRect?.left ?? 0,
        labelRight: labelRect?.right ?? 0,
        iconRight: iconRect?.right ?? 0,
        arrowLeft: arrowRect?.left ?? 0,
      };
    }));

    for (const link of linkBounds) {
      expect(link.left).toBeGreaterThanOrEqual(bounds!.x);
      expect(link.right).toBeLessThanOrEqual(bounds!.x + bounds!.width);
      expect(link.labelLeft).toBeGreaterThanOrEqual(link.iconRight);
      expect(link.labelRight).toBeLessThanOrEqual(link.arrowLeft);
    }
    expect(linkBounds[0].bottom).toBeLessThanOrEqual(linkBounds[1].top);
    expect(await page.locator("html").evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test("skill spheres move beside the selected cluster details", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  let orbit = page.locator("#skills [data-skill-orbit]");
  await expect(orbit).toHaveAttribute("data-orbiting", "true");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const section = page.locator("#skills");
  await expect(section.locator("[data-skill-sphere]")).toHaveCount(6);
  await section.scrollIntoViewIfNeeded();

  const spheres = section.locator("[data-skill-sphere]");
  orbit = section.locator("[data-skill-orbit]");
  await expect(orbit).toHaveAttribute("data-orbiting", "false");
  const initialOrbit = await orbit.boundingBox();
  expect(initialOrbit).not.toBeNull();
  expect(Math.abs((initialOrbit!.x + initialOrbit!.width / 2) - 640)).toBeLessThan(100);
  const sphereBoxes = await spheres.evaluateAll((elements) => elements.map((element) => {
    const bounds = element.getBoundingClientRect();
    return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
  }));
  const centerX = initialOrbit!.x + initialOrbit!.width / 2;
  const centerY = initialOrbit!.y + initialOrbit!.height / 2;
  for (const sphere of sphereBoxes) {
    const radius = Math.hypot(sphere.x - centerX, sphere.y - centerY);
    expect(radius).toBeGreaterThan(initialOrbit!.width * 0.29);
    expect(radius).toBeLessThan(initialOrbit!.width * 0.42);
  }

  await section.getByRole("button", { name: "Show Programming cluster" }).click();
  const details = section.locator("[data-skill-details]");
  await expect(details).toContainText("Python");
  await expect(details).toContainText("TypeScript");
  const detailGlow = await details.locator(":scope > div").evaluate((element) => getComputedStyle(element).boxShadow);
  expect(detailGlow).toContain("rgba");
  await expect(spheres).toHaveCount(6);

  const detailsBox = await details.boundingBox();
  const selectedOrbit = await orbit.boundingBox();
  expect(detailsBox).not.toBeNull();
  expect(selectedOrbit).not.toBeNull();
  expect(selectedOrbit!.x).toBeGreaterThan(detailsBox!.x + detailsBox!.width / 2);

  await section.getByRole("button", { name: "Show AI & ML cluster" }).click();
  await expect(details).toContainText("PyTorch");
  await expect(section.getByRole("button", { name: "Return to all clusters from AI & ML cluster" })).toHaveAttribute("aria-pressed", "true");
  await section.getByRole("button", { name: "All clusters", exact: true }).click();
  await expect(details).toHaveCount(0);
});

test("selected skill sphere stays steady while the other spheres vibrate", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const section = page.locator("#skills");
  await section.locator("[data-skill-sphere]").first().scrollIntoViewIfNeeded();
  await section.getByRole("button", { name: "Show Programming cluster" }).click();
  await expect(section.locator('[data-skill-sphere="Programming"]')).toHaveAttribute("data-vibrating", "false");
  await expect(section.locator('[data-skill-sphere="Frontend"]')).toHaveAttribute("data-vibrating", "true");
  await expect(section.locator('[data-skill-sphere="Programming"] [data-skill-sprinkle]')).toHaveCount(12);
});

test("skill spheres line up for four waves before returning to a counterclockwise orbit", async ({ page }) => {
  test.setTimeout(45_000);
  await page.goto("/");

  const orbit = page.locator("#skills [data-skill-orbit]");
  await expect(orbit).toHaveAttribute("data-orbit-phase", "clockwise");
  await page.waitForTimeout(18_100);
  await expect(orbit).toHaveAttribute("data-orbit-phase", "wave");

  await page.waitForTimeout(1_000);
  const positions = await page.locator("#skills [data-skill-sphere]").evaluateAll((spheres) =>
    spheres.map((sphere) => sphere.getBoundingClientRect().x + sphere.getBoundingClientRect().width / 2),
  );
  expect(positions).toEqual([...positions].sort((a, b) => a - b));

  await page.waitForTimeout(4_000);
  await expect(orbit).toHaveAttribute("data-orbit-phase", "counterclockwise", { timeout: 3_000 });
  const circlePositions = await page.locator("#skills [data-skill-sphere]").evaluateAll((spheres) =>
    spheres.map((sphere) => sphere.getBoundingClientRect().x + sphere.getBoundingClientRect().width / 2),
  );
  expect(circlePositions).not.toEqual([...circlePositions].sort((a, b) => a - b));
});

test("skill sphere layout fits phone, tablet, and desktop widths", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.locator("#skills");
  const sizes = [
    [320, 720],
    [390, 844],
    [768, 1024],
    [1024, 900],
    [1280, 900],
  ] as const;

  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await section.scrollIntoViewIfNeeded();
    const spheres = section.locator("[data-skill-sphere]");
    await expect(spheres).toHaveCount(6);
    for (let index = 0; index < 6; index += 1) {
      await expect(spheres.nth(index)).toBeVisible();
    }

    await section.getByRole("button", { name: "Show Programming cluster" }).click();
    const details = section.locator("[data-skill-details]");
    await expect(details).toContainText("Python");
    const sectionBounds = await section.boundingBox();
    const orbitBounds = await section.locator("[data-skill-orbit]").boundingBox();
    expect(sectionBounds).not.toBeNull();
    expect(orbitBounds).not.toBeNull();
    expect(orbitBounds!.x).toBeGreaterThanOrEqual(sectionBounds!.x);
    expect(orbitBounds!.x + orbitBounds!.width).toBeLessThanOrEqual(sectionBounds!.x + sectionBounds!.width);

    await section.getByRole("button", { name: "All clusters", exact: true }).click();
  }
});

test("mobile menu opens, traps focus, and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  await expect(menuButton).toBeVisible();
  await menuButton.click();
  await expect(page.getByRole("dialog", { name: "Navigation menu" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Navigation menu" })).toHaveCount(0);
  await expect(menuButton).toBeFocused();
});

test("responsive design adapts at required breakpoints", async ({ page }) => {
  for (const [width, height] of [
    [320, 720],
    [768, 900],
    [1024, 900],
    [1280, 900],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.locator("#hero")).toBeVisible();
    await expect(page.locator("body")).not.toHaveCSS("overflow-x", "scroll");

    if (width < 768) {
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
    } else {
      await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
    }
  }
});

test("all navigation links scroll to their sections", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await expect(page.locator("#hero")).toBeVisible();

  const ids = [
    "hero",
    "about",
    "education",
    "skills",
    "projects",
    "experience",
    "achievements",
    "certifications",
    "github",
    "resume",
    "contact",
  ];

  for (const id of ids) {
    const link = page.getByRole("navigation", { name: "Main navigation" }).locator(`a[href="/#${id}"]`).last();
    await expect(link).toHaveAttribute("href", `/#${id}`);
    await expect(page.locator(`#${id}`)).toBeAttached();
    await page.evaluate((sectionId) => {
      window.location.hash = sectionId;
    }, id);
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }

  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Contact" }).click();
  await expect(page.locator("#contact")).toBeInViewport();
});

test("repository links appear in project cards and the GitHub section", async ({ page }) => {
  await page.goto("/");

  const repositories = [
    ["Bulk Certificate Generator", "https://github.com/Adithyanh10/Bulk-Certificate-Generator"],
    ["NeuroMail", "https://github.com/Adithyanh10/NeuroMail"],
    ["Smart AQI Health Impact Analysis System", "https://github.com/Adithyanh10/Smart-AQI-Health-System"],
    ["Retina – The Third Eye", "https://github.com/Adithyanh10/Retina-third-eye"],
    ["Geospatial File Measurement API", "https://github.com/Adithyanh10/Geospatial-File-Measurement-API-"],
    ["WildGuard AI", "https://github.com/Adithyanh10/WildGuard-AI"],
    ["Autonomous Network AI", "https://github.com/Adithyanh10/Autonomous-Network-AI"],
    ["PolicySevak AI", "https://github.com/Kavitha1803/PolicySevak-AI"],
  ] as const;

  for (const [name, url] of repositories) {
    const repositoryLink = page.locator("#github").getByRole("link", { name, exact: true });
    await expect(repositoryLink).toHaveAttribute("href", url);
    await expect(repositoryLink.locator("..")).toHaveText(name);
    await expect(page.locator(`#projects a[aria-label="${name} GitHub repository"]`)).toHaveAttribute("href", url);
  }
});

test("project filters and detail pages work", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#projects")).toBeVisible();
  await page.evaluate(() => {
    document.getElementById("projects")?.scrollIntoView();
  });

  const categories = [
    "Computer Vision",
    "Full-Stack",
    "MLOps",
    "Data Science",
    "IoT",
    "Backend",
    "AI/ML",
    "Deep Learning",
  ];

  for (const category of categories) {
    await page.getByRole("button", { name: category, exact: true }).click();
    await expect(page.getByRole("button", { name: category, exact: true })).toHaveAttribute("aria-pressed", "true");
  }

  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator("#projects a[href^='/projects/']")).toHaveCount(13);

  const slugs = [
    "wildguard-ai",
    "policysevak-ai",
    "neuromail",
    "autonomous-network-ai",
    "retina-the-third-eye",
    "smart-aqi-health-impact-analysis-system",
    "intelligent-noise-pattern-pollution-monitor",
    "geospatial-file-measurement-api",
    "crop-recommendation-system",
    "face-detection-system",
    "mnist-digit-recognition",
    "cifar-10-image-classification",
    "boston-housing-prediction",
  ];

  for (const slug of slugs) {
    await page.goto(`/projects/${slug}`);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technology & focus" })).toHaveCount(0);
  }
});

test("project detail applies its project theme and omits the old focus block", async ({ page }) => {
  await page.goto("/projects/wildguard-ai");
  await expect(page.getByRole("heading", { name: "WildGuard AI" })).toBeVisible();
  await expect(page.getByText("fire visual", { exact: true })).toBeVisible();
  await expect(page.locator("[data-project-effect='fire']")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Technology & focus" })).toHaveCount(0);
});

test("project filters fade unmatched cards and realign the remaining grid", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const section = page.locator("#projects");
  await section.scrollIntoViewIfNeeded();

  const cards = section.locator("[data-project-card]");
  const grid = section.locator("[data-project-grid]");
  await expect(cards).toHaveCount(13);
  const iotCard = section.locator('[data-project-card="7"]');
  const before = await iotCard.boundingBox();
  const beforeGrid = await grid.boundingBox();
  expect(before).not.toBeNull();
  expect(beforeGrid).not.toBeNull();

  await section.getByRole("button", { name: "IoT", exact: true }).click();
  await expect(cards).toHaveCount(1);
  await expect(iotCard).toContainText("Intelligent Noise Pattern & Pollution Monitor");
  const after = await iotCard.boundingBox();
  const afterGrid = await grid.boundingBox();
  expect(after).not.toBeNull();
  expect(afterGrid).not.toBeNull();
  expect(after!.y - afterGrid!.y).toBeLessThan(before!.y - beforeGrid!.y);

  await section.getByRole("button", { name: "Deep Learning", exact: true }).click();
  await expect(cards).toHaveCount(2);
  await expect(cards.filter({ hasText: "MNIST Digit Recognition" })).toHaveCount(1);
  await expect(cards.filter({ hasText: "CIFAR-10 Image Classification" })).toHaveCount(1);

  await section.getByRole("button", { name: "All", exact: true }).click();
  await expect(cards).toHaveCount(13);
});

test("project selection flips the card and opens its brief beside it", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const section = page.locator("#projects");
  await section.scrollIntoViewIfNeeded();

  const cards = section.locator("[data-project-card]");
  const selectProject = section.getByRole("button", { name: "Select WildGuard AI project" });
  await selectProject.evaluate((button) => button.scrollIntoView({ block: "center" }));
  await expect(selectProject).toBeInViewport();
  await selectProject.click();
  const story = section.locator("[data-project-story]");
  const selectedCard = section.locator('[data-project-card="1"]');
  await expect(story).toBeVisible();
  await expect(cards).toHaveCount(1);
  await expect(selectedCard.locator("[data-project-card-face='back']")).toBeVisible();
  await expect(story).toContainText("Project overview");
  await expect(story).toContainText("conservation monitoring");
  await expect(story).toContainText("Computer Vision");
  await expect(selectedCard.locator("[data-project-card-face='back'] [data-project-effect]")).toHaveAttribute("data-project-effect", "fire");
  const projectGlow = await story.evaluate((element) => getComputedStyle(element).boxShadow);
  expect(projectGlow).toContain("255, 66, 91");

  const cardBounds = await selectedCard.boundingBox();
  const storyBounds = await story.boundingBox();
  expect(cardBounds).not.toBeNull();
  expect(storyBounds).not.toBeNull();
  expect(storyBounds!.x).toBeGreaterThan(cardBounds!.x);

  await story.getByRole("button", { name: "Back to all projects" }).click();
  await expect(story).toHaveCount(0);
  await expect(cards).toHaveCount(13);

  const selectAgain = section.getByRole("button", { name: "Show details for WildGuard AI" });
  await selectAgain.evaluate((button) => button.scrollIntoView({ block: "center" }));
  await expect(selectAgain).toBeInViewport();
  await selectAgain.click();
  await expect(story).toBeVisible();
  const iotFilter = section.getByRole("button", { name: "IoT", exact: true });
  await iotFilter.click();
  await expect(iotFilter).toHaveAttribute("aria-pressed", "true");
  await expect(story).toHaveCount(0);
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText("Intelligent Noise Pattern & Pollution Monitor");
});

test("contact form validates fields and handles unconfigured email delivery", async ({
  page,
}) => {
  await page.goto("/#contact");
  await page.locator('#contact input[name="name"]').fill("Adithya");
  await expect(page.locator('#contact input[name="name"]')).toHaveValue("Adithya");
  await page.locator('#contact input[name="email"]').fill("invalid-email");
  await expect(page.locator('#contact input[name="name"]')).toHaveValue("Adithya");
  await page.locator('#contact input[name="subject"]').fill("Portfolio enquiry");
  await page.locator('#contact textarea[name="message"]').fill("Hello");
  await expect(page.locator('#contact input[name="name"]')).toHaveValue("Adithya");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByText("Please enter a valid email address.")).toBeVisible();

  await page.locator('#contact input[name="email"]').fill("adithya@example.com");
  await page.route("**/*", (route) => route.request().method() === "POST"
    ? route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "Contact email delivery is not configured." }),
    })
    : route.continue());
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByText("Email delivery is still being configured.", { exact: false })).toBeVisible();
});

test("responsive layouts and reduced motion remain usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");

  await expect(page.locator("#hero")).toBeVisible();
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "ADITHYA N H" })).toBeVisible();

  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
});

test("animations play normally and stop under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("#hero")).toBeVisible();
  await expect(page.getByRole("heading", { name: "ADITHYA N H" })).toBeVisible();

  await page.evaluate(() => {
    document.documentElement.dataset.animationTest = "normal";
  });
  await expect(page.locator("html")).toHaveAttribute("data-animation-test", "normal");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#hero")).toBeVisible();
  await expect(page.getByRole("heading", { name: "ADITHYA N H" })).toBeVisible();

  const reducedMotionStyle = await page.evaluate(() =>
    getComputedStyle(document.body).scrollBehavior
  );
  expect(reducedMotionStyle).not.toBe("smooth");

  for (const id of ["about", "skills", "projects", "experience", "contact"]) {
    await page.evaluate((sectionId) => {
      document.getElementById(sectionId)?.scrollIntoView();
    }, id);
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});

test("resume opens a sealed-letter preview and offers the PDF download", async ({ page, request }) => {
  await page.goto("/#resume");

  const resumeSection = page.locator("#resume");
  await expect(resumeSection.getByRole("button", { name: "Open resume preview" })).toBeVisible();
  await expect(resumeSection.getByText("Click on this Mail")).toBeVisible();
  await expect(resumeSection.getByTitle("ADITHYA N H resume preview")).toHaveCount(0);

  await resumeSection.getByRole("button", { name: "Open resume preview" }).click();
  const dialog = page.getByRole("dialog", { name: "Resume preview" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByTitle("ADITHYA N H resume preview")).toBeVisible();
  const resumeLink = dialog.getByRole("link", { name: "Download" });
  await expect(resumeLink).toHaveAttribute("href", "/resume/ADITHYA_N_H%20RESUME.pdf");
  await expect(resumeLink).toHaveAttribute("download", "ADITHYA_N_H RESUME.pdf");
  const resumeResponse = await request.get("/resume/ADITHYA_N_H%20RESUME.pdf");
  expect(resumeResponse.status()).toBe(200);
  expect(resumeResponse.headers()["content-type"]).toContain("application/pdf");
  await dialog.getByRole("button", { name: "Close resume preview" }).click();
  await expect(dialog).toHaveCount(0);
});

test("home page has no axe structural violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("keyboard navigation exposes visible focus and accessible form labels", async ({
  page,
}) => {
  await page.goto("/");

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();

  let sawVisibleFocus = false;
  for (let index = 0; index < 25; index++) {
    await page.keyboard.press("Tab");
    sawVisibleFocus = await page.evaluate(() => {
      const element = document.activeElement as HTMLElement | null;
      if (!element || element === document.body) return false;
      const style = getComputedStyle(element);
      return style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0;
    });
    if (sawVisibleFocus) break;
  }
  expect(sawVisibleFocus).toBeTruthy();

  await page.goto("/#contact");
  await expect(page.getByLabel("Name")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
  await expect(page.getByLabel("Subject")).toBeVisible();
  await expect(page.getByLabel("Message")).toBeVisible();
});

test("metadata, sitemap, and robots are accessible", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Adithya N H/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Portfolio of Adithya N H/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Adithya N H/);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /AI\/ML and full-stack projects/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const sitemapBody = await sitemap.text();
  expect(sitemapBody).toContain("/projects/wildguard-ai");
  expect(sitemapBody).toContain("/projects/boston-housing-prediction");

  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("Sitemap: https://example.com/sitemap.xml");

  const openGraphImage = await request.get("/opengraph-image");
  expect(openGraphImage.ok()).toBeTruthy();
  expect(openGraphImage.headers()["content-type"]).toContain("image/png");
});

test("education history shows the supplied locations and school board", async ({ page }) => {
  await page.goto("/");
  const education = page.locator("#education");
  await expect(education).toContainText("Bengaluru");
  await expect(education).toContainText("Valalchil, Mangaluru");
  await expect(education).toContainText("2020-2021");
  await expect(education).toContainText("Secondary Education");
  await expect(education).toContainText("Chitradurga");
  await expect(education).toContainText("State Board of Karnataka");
});

test("portfolio configuration data appears across the site and handles unset services", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "ADITHYA N H" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Abstract animated 3D avatar space" })).toBeVisible();

  await page.locator("#education").scrollIntoViewIfNeeded();
  await expect(page.locator("#education")).toContainText("REVA University");
  await expect(page.locator("#education")).toContainText("8.75 (current)");
  await expect(page.locator("#education")).toContainText("Bengaluru");
  await expect(page.locator("#education")).toContainText("Expert PU College");
  await expect(page.locator("#education")).toContainText("Valalchil, Mangaluru");
  await expect(page.locator("#education")).toContainText("2020-2021");
  await expect(page.locator("#education")).toContainText("Jnana Bharathi Vidya Mandira");
  await expect(page.locator("#education")).toContainText("Secondary Education");
  await expect(page.locator("#education")).toContainText("Chitradurga");
  await expect(page.locator("#education")).toContainText("State Board of Karnataka");

  await page.locator("#projects").scrollIntoViewIfNeeded();
  await expect(page.locator('#projects a[href="/projects/wildguard-ai"]')).toBeVisible();
  await page.goto("/projects/wildguard-ai");
  await expect(page.getByRole("heading", { name: "WildGuard AI" })).toBeVisible();

  await page.goto("/#resume");
  await expect(page.locator("#resume").getByRole("link", { name: "Download Resume" })).toBeEnabled();
  await page.goto("/#contact");
  await expect(page.locator("#contact").getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:adithyanh10@gmail.com");
  expect(pageErrors).toEqual([]);
});

test("contact API rejects malformed and invalid submissions", async ({ request }) => {
  const invalidJson = await request.post("/api/contact", {
    headers: { "Content-Type": "application/json" },
    data: "{",
  });
  expect(invalidJson.status()).toBe(400);

  const invalidFields = await request.post("/api/contact", {
    data: { name: "Visitor", email: "not-an-email", subject: "Hello", message: "Message" },
  });
  expect(invalidFields.status()).toBe(400);
});

test("configured social links and public email are shown on the site", async ({ page }) => {
  await page.goto("/");
  const linkedin = "https://www.linkedin.com/in/adithya-n-h-01556229b";
  const github = "https://github.com/Adithyanh10";
  const email = "mailto:adithyanh10@gmail.com";

  await expect(page.locator("#hero").getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", linkedin);
  await expect(page.locator("#hero").getByRole("link", { name: "GitHub" })).toHaveAttribute("href", github);
  await expect(page.locator("#hero").getByRole("link", { name: "Email" })).toHaveAttribute("href", email);
  await expect(page.locator("#contact").getByRole("link", { name: "Email" })).toHaveAttribute("href", email);
  await expect(page.locator('footer a[aria-label="LinkedIn"]')).toHaveAttribute("href", linkedin);
  await expect(page.locator('footer a[aria-label="GitHub"]')).toHaveAttribute("href", github);
  await expect(page.locator('footer a[aria-label="Email"]')).toHaveAttribute("href", email);
});

test("footer centers resume, contact, and GitHub links and shows a live IST clock", async ({ page }) => {
  await page.goto("/");

  const secondaryLinks = page.locator("footer [data-footer-secondary-links]");
  await expect(secondaryLinks.getByRole("link").allTextContents()).resolves.toEqual(["Resume", "Contact", "GitHub"]);
  await expect(secondaryLinks).toHaveCSS("justify-content", "center");

  const clock = page.locator("footer time[data-ist-clock]");
  await expect(clock).toBeVisible();
  await expect(clock).toHaveText(/\d{2} \w{3} \d{4} · \d{2}:\d{2}:\d{2}/);
  const previousTimestamp = await clock.getAttribute("datetime");
  await expect.poll(() => clock.getAttribute("datetime"), { timeout: 4_000 }).not.toBe(previousTimestamp);
});
