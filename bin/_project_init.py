"""Shared declarative contract for project-init tools."""

VERDICTS = {
    "READY": 0,
    "NEEDS": 1,
    "INVALID": 2,
    "CONFLICT": 3,
    "OFF": 4,
    "ERROR": 5,
}

PRIORITY = ["ERROR", "INVALID", "CONFLICT", "NEEDS", "READY", "OFF"]


def rc_for(verdict):
    return VERDICTS[verdict]


LIMITS = {
    "agents_max_lines": 120,
    "tree_entries": 100000,
    "content_budget_bytes": 8388608,
    "log_records_per_run": 3,
    "log_sources": 3,
    "log_bytes": 8192,
    "portfolio_roots": 128,
    "portfolio_seconds": 120,
    "portfolio_per_project_seconds": 5,
}

ARTIFACT_KINDS = ("dryrun", "draft")
