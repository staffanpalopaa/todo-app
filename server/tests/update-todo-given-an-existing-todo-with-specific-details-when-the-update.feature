Feature: Update Todo

  Scenario: Given an existing todo with specific details; When the Update Todo command is invoked with new details for that todo; Then a Todo Updated event is published, and the todo's details are changed.
    Given an existing todo with specific details
    When the Update Todo command is invoked with new details for that todo
    Then a Todo Updated event is published, and the todo's details are changed.