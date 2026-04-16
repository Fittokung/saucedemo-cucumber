Feature: User Login
  As a registered user
  I want to log in to Sauce Demo
  So that I can access the product inventory

  # Happy Path 1
  Scenario: Successful login with valid credentials
    Given the user is on the Sauce Demo login page
    When the user logs in with username "standard_user" and correct password
    Then the product inventory page should be displayed

  # Happy Path 2
  Scenario: User logs out successfully
    Given the user is logged in as "standard_user"
    When the user logs out from the system
    Then the login page should be displayed

  # Negative Path
  Scenario: Login fails with invalid credentials
    Given the user is on the Sauce Demo login page
    When the user logs in with invalid credentials
    Then an error message should be displayed indicating login failure

  # Edge / Exception Path
  Scenario: Locked out user is prevented from logging in
    Given the user is on the Sauce Demo login page
    When the user logs in as "locked_out_user"
    Then a locked out error message should be displayed
