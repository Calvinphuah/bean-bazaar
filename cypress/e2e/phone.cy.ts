// Phone screens: every button you need must be on screen and not covered.
const SCREENS: { name: string; width: number; height: number }[] = [
  { name: "upright iPhone", width: 393, height: 659 },
  { name: "small upright phone", width: 375, height: 548 },
  { name: "sideways iPhone", width: 852, height: 393 },
]

for (const screen of SCREENS) {
  describe(`On a ${screen.name} (${screen.width}x${screen.height})`, () => {
    beforeEach(() => {
      cy.viewport(screen.width, screen.height)
      cy.openGame()
    })

    it("shows the start screen buttons", () => {
      cy.contains("button", "Deal me in").should("be.visible")
      cy.contains("button", "How to play").should("be.visible")
    })

    for (const botCount of [2, 4]) {
      it(`fits a ${botCount}-bot table, with the plant buttons on screen`, () => {
        cy.deal(botCount, "Easy")

        cy.get('button:contains("Plant here")').each((button) => expectOnScreen(button[0]!, screen))
        cy.contains("button", "Plant here").click()
        cy.contains("button", "Flip 2 cards").then((button) => expectOnScreen(button[0]!, screen))
      })
    }
  })
}

function expectOnScreen(element: HTMLElement, screen: { width: number; height: number }): void {
  const box = element.getBoundingClientRect()
  const label = element.getAttribute("aria-label") ?? element.textContent ?? "button"
  expect(box.left, `${label} left edge`).to.be.at.least(0)
  expect(box.top, `${label} top edge`).to.be.at.least(0)
  expect(box.right, `${label} right edge`).to.be.at.most(screen.width)
  expect(box.bottom, `${label} bottom edge`).to.be.at.most(screen.height)
}
