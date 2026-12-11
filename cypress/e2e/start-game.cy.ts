// The start screen: pick the table, deal, and land on your first turn.
describe("Starting a game", () => {
  beforeEach(() => {
    cy.openGame()
  })

  it("picks 3 bots on Normal by default", () => {
    cy.contains("button", "3 bots").should("have.attr", "aria-pressed", "true")
    cy.contains("button", "Normal").should("have.attr", "aria-pressed", "true")
    cy.contains("Bots plan ahead and offer you deals")
  })

  it("explains each bot level when it is picked", () => {
    cy.contains("button", "Smart").click()
    cy.contains("button", "Smart").should("have.attr", "aria-pressed", "true")
    cy.contains("watch who's winning")
  })

  for (const botCount of [2, 3, 4]) {
    it(`deals a table with ${botCount} bots and starts on your turn`, () => {
      cy.deal(botCount)

      cy.get('[aria-label$="cards in hand"]').should("have.length", botCount)
      cy.get('button:contains("Plant here")').should("have.length.at.least", 1)
    })
  }

  it("opens the tutorial on a first game", () => {
    cy.visit("/", { onBeforeLoad: (window) => window.localStorage.clear() })
    cy.contains("button", "Deal me in").click()

    cy.get('[role="dialog"]').should("contain", "Your hand")
  })
})
