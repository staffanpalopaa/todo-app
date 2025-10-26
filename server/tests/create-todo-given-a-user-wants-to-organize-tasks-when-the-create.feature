Feature: Create Todo

  Scenario: Given a user wants to organize tasks; When the Create Todo command is invoked with task details; Then a Todo Created event is published, and the new todo is added to the list.
    Given a user wants to organize tasks
    When the Create Todo command is invoked with task details
    Then a Todo Created event is published, and the new todo is added to the list.