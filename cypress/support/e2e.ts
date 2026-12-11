import { seededRandom } from "../../src/engine/random"

const TUTORIAL_KEY = "bean-bazaar-tutorial-seen"

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Opens the game with the tutorial marked seen and a fixed deal, so every run plays the same cards. */
      openGame(options?: { seed?: number }): Chainable<void>
      /** Starts a game from the start screen. */
      deal(botCount?: number, level?: "Easy" | "Normal" | "Smart"): Chainable<void>
    }
  }
}

// The offline service worker from an earlier test can serve and reload the page behind Cypress's back, so tests run without it.
Cypress.on("window:before:load", (window) => {
  Reflect.deleteProperty(Object.getPrototypeOf(window.navigator), "serviceWorker")
})

Cypress.Commands.add("openGame", ({ seed = 7 } = {}) => {
  cy.visit("/", {
    onBeforeLoad(window) {
      window.localStorage.setItem(TUTORIAL_KEY, "yes")
      window.Math.random = seededRandom(seed)
    },
  })
})

Cypress.Commands.add("deal", (botCount = 2, level = "Easy") => {
  cy.contains("button", `${botCount} bots`).click()
  cy.contains("button", level).click()
  cy.contains("button", "Deal me in").click()
  cy.contains("Drag your", { timeout: 15000 })
})
