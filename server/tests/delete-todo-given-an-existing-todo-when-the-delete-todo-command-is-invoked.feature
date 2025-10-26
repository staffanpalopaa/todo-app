Feature: Delete Todo

  Scenario: Given an existing todo; When the Delete Todo command is invoked for that todo; Then a Todo Deleted event is published, and the todo is removed.
    Given an existing todo
    When the Delete Todo command is invoked for that todo
    Then a Todo Deleted event is published, and the todo is removed.