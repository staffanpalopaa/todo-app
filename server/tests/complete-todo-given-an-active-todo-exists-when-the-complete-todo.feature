Feature: Complete Todo

  Scenario: Given an active todo exists; When the Complete Todo command is invoked for that todo; Then a Todo Completed event is published, and the todo is marked as completed.
    Given an active todo exists
    When the Complete Todo command is invoked for that todo
    Then a Todo Completed event is published, and the todo is marked as completed.