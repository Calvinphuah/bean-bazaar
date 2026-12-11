// One full turn on a fixed deal: plant, flip, keep the flipped cards, plant them, draw.
describe("Playing a turn", () => {
  beforeEach(() => {
    cy.openGame()
    cy.deal(2, "Easy")
  })

  it("plants the front card into a field", () => {
    cy.contains("button", "Plant here").click()

    cy.contains("Plant one more card, or flip 2 cards to trade.")
    cy.contains("button", "Undo").should("be.visible")
  })

  it("takes back a plant with Undo", () => {
    cy.contains("button", "Plant here").click()
    cy.contains("button", "Undo").click()

    cy.contains("Drag your")
    cy.contains("button", "Undo").should("not.exist")
  })

  it("plays a whole turn and hands over to the bots, then back to you", () => {
    cy.contains("button", "Plant here").click()
    cy.contains("button", "Flip 2 cards").click()
    cy.contains("button", "Done trading").click()

    cy.contains("Plant your traded beans")
    plantAllPending()

    cy.contains("button", "Draw 3").click()
    cy.contains("button", "Skip").click()
    cy.contains("Drag your", { timeout: 15000 })
  })
})

// Plants each kept card, harvesting the first field when none can take it (2 flipped cards at most).
function plantAllPending(cardsLeft = 2): void {
  cy.get("body").then((body) => {
    if (cardsLeft === 0 || !body.text().includes("Plant your traded beans")) return
    if (body.find('button:contains("Plant here")').length === 0) cy.contains("button", "Harvest").click()
    cy.contains("button", "Plant here").click()
    plantAllPending(cardsLeft - 1)
  })
}
