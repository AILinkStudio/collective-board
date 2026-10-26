from enum import Enum


class TaskStatus(str, Enum):
    TODO = "Todo"
    IN_PROGRESS = "In Progress"
    IN_REVIEW = "In Review"
    DONE = "Done"


class Assignee(str, Enum):
    USMAN = "Usman"
    MINH = "Minh"
    BANGKIT = "Bangkit"
    FAID = "Faid"
    PRATIK = "Pratik"
