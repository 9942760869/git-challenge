Feature: Flipkart Login

  Scenario: Valid Login
    Given User launches the Flipkart website
    When User enters username and password
    And Clicks the login button
    Then User should be logged in
