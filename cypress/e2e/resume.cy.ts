// The game is saved in the browser, so a reload carries on where you left off.
describe("Resuming a game", () => {
  it("keeps your plant after a reload", () => {
    cy.openGame()
    cy.deal(2, "Easy")
    cy.contains("button", "Plant here").click()
    cy.contains("Plant one more card, or flip 2 cards to trade.")

    cy.reload()

    cy.contains("button", "Deal me in").should("not.exist")
    cy.contains("Plant one more card, or flip 2 cards to trade.")
    cy.get('[aria-label$="cards in hand"]').should("have.length", 2)
  })

  it("asks before ending the game, then starts over", () => {
    cy.openGame()
    cy.deal(2, "Easy")

    cy.contains("button", "New game").click()
    cy.contains("Start a new game?")
    cy.contains("button", "Keep playing").click()
    cy.contains("Start a new game?").should("not.exist")

    cy.contains("button", "New game").click()
    cy.get('[aria-label="Start a new game"]').contains("button", "New game").click()

    cy.contains("button", "Deal me in")
    cy.reload()
    cy.contains("button", "Deal me in")
  })
})
