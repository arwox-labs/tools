#!/usr/bin/env python3
"""Check the policy clauses in section B of 04-spec-gaps.md."""

import argparse
from pathlib import Path
import re


POLICY = Path("/root/.config/opencode/AGENTS.md")
PROHIBITION = r"\b(?:no|never|do not|must not|skip|disabl\w*|exclud\w*|forbid\w*|prohibit\w*|disallow\w*|without)\b"
ON_REQUEST = r"\b(?:only (?:when|if|on|by|as|upon)|on demand|as required)\b"
START = r"\b(?:run|invoke|launch|call|load|start|trigger|enable|allow|permit|use)\b"
IMPLEMENT = r"\b(?:speckit|spec kit)[- :/\w]*\bimplement\b"
AUTO = r"\b(?:always|auto\w*|by default|unconditional\w*|every task)\b"
CI_OUTCOME = r"\b(?:decid\w*|decisi\w*|resolv\w*|result\w*|conclud\w*|finish\w*|settle\w*|complet\w*|terminal)\b"
REISSUE = r"\b(?:re[- ]?(?:issu\w*|dispatch\w*|launch\w*|assign\w*)|dispatch again|launch again|second dispatch|new (?:task|stage|launch))\b"
NESTED_LFG = r"\blfg\b", r"\b(?:nest\w*|inner|inside|child|subordinate)\b"
ORDERED_REVIEW = r"\btester\b.*\bce-code-review\b.*\bverifier\b|\bbetween (?:the )?tester and (?:the )?verifier\b"


# Each tuple describes a clause, with all its terms required in the same statement.
REQUIRED = {
    "spec": {
        "build-input": (r"\bbuild\b", r"\bspecify\b", r"\bclarify\b", r"\bplan\b"),
        "analyst-input": (r"\banalyst\b", r"\bspecify\b", r"\bclarify\b", r"\bplan\b"),
        **{
            name: (term, r"\bproject\b", ON_REQUEST)
            for name, term in {
                "data-model": r"\bdata model\b",
                "contracts": r"\bcontracts\b",
                "quickstart": r"\bquick[- ]?start\b",
            }.items()
        },
        "no-implement": (IMPLEMENT, PROHIBITION),
        "no-extension-hooks": (r"\bextension\b", r"\bhooks?\b", PROHIBITION),
        "no-branch-hooks": (r"\bbranch\b", r"\bhooks?\b", PROHIBITION),
    },
    "super": {
        "no-auto-loader": (r"\busing-superpowers\b", PROHIBITION),
        "no-branch-finish": (r"\bfinishing-a-development-branch\b", PROHIBITION),
        "ce-in-role": (r"\bce\b|\bcompound engineering\b", r"\brole\b", r"\b(?:select\w*|choos\w*|chosen)\b"),
        "no-git-route": (r"\bgit\b", r"\b(?:workflow|route|routing)\b", PROHIBITION),
    },
    "ce": {
        "build-plan": (r"\bce-plan\b", r"\bbuild\b"),
        "work-handoff": (r"\bce-work\b", r"\b(?:handoff|dispatch|assign\w*|issu\w*)\b"),
        "report-only": (r"\bce-code-review\b", r"\b(?:report[- ]only|only (?:as|a)\b.*\breport\b|report\b.*\bonly\b)"),
        "review-once": (r"\bce-code-review\b", r"\b(?:once|exactly (?:one|1))\b"),
        "review-order": (r"\bce-code-review\b", ORDERED_REVIEW),
        "open-pr-ci": (r"\bce-babysit-pr\b", r"\bopen\b", r"\bpr\b|\bpull request\b", ON_REQUEST, r"\buntil\b", r"\bci\b", CI_OUTCOME),
        "ambiguous-only": (r"\bce-brainstorm\b", ON_REQUEST, r"\b(?:material|substantial|significant)\b", r"\bambigu\w*\b"),
        "no-nested-lfg": (*NESTED_LFG, PROHIBITION),
        "no-gate-bypass": (r"\bbypass\w*\b", r"\b(?:admission|gate|authorization|approval)\b", PROHIBITION),
    },
    "contour": {
        "lead-tracking": (r"\bbeads\b", r"\blead\b", r"\btrack\w*\b"),
        "init-entry": (r"\bproject-init\b", r"\b(?:entry|enter\w*|onboarding)\b"),
        "owner-reply": (r"\bcommunicat\w*\b", r"\b(?:repl\w*|respond\w*|response|answer\w*)\b"),
        "executor-method": (r"\b(?:executor|implementer|worker)\b", r"\b(?:implementation|execution)\b", r"\b(?:method|technique)\b"),
        "csb-evidence": (r"\bcsb\b", r"\b(?:attach\w*|record\w*|append\w*)\b", r"\bevidence\b", r"\b(?:current|same|existing) (?:stage|step)\b"),
        "csb-no-reissue": (r"\bcsb\b", REISSUE, PROHIBITION),
    },
}

FORBIDDEN = {
    "spec": {
        "implement-launch": (IMPLEMENT, START),
        "automatic-hook": (r"\b(?:extension|branch)\b", r"\bhooks?\b", AUTO),
    },
    "super": {
        "loader-launch": (r"\busing-superpowers\b", r"\bautomatic\w*\b|" + START),
        "branch-finish-launch": (r"\bfinishing-a-development-branch\b", START),
    },
    "ce": {
        "nested-lfg": (*NESTED_LFG, START),
        "unconditional-brainstorm": (r"\bce-brainstorm\b", AUTO),
        "unconditional-monitoring": (r"\bce-babysit-pr\b", AUTO),
    },
    "contour": {"csb-reissue": (r"\bcsb\b", REISSUE)},
}


def clauses(text):
    fenced = False
    for number, line in enumerate(text.splitlines(), 1):
        if line.lstrip().startswith(("```", "~~~")):
            fenced = not fenced
        elif not fenced:
            for clause in re.split(r";|(?<=[.!?])\s+", line.lower().replace("`", "")):
                yield number, clause


def check(family, statements):
    details = []
    code = 0
    for forbidden, checks in ((False, REQUIRED[family]), (True, FORBIDDEN[family])):
        for label, terms in checks.items():
            lines = set()
            for number, clause in statements:
                if not all(re.search(term, clause) for term in terms):
                    continue
                if forbidden and re.search(PROHIBITION, clause):
                    continue
                if AUTO in terms and re.search(ON_REQUEST, clause):
                    continue
                lines.add(number)
            if bool(lines) == forbidden:
                code = 1
            observed = ",".join(map(str, sorted(lines))) or "absent"
            details.append(f"{label}={observed}")
    return code, " ".join(details)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("families", nargs="+", choices=tuple(REQUIRED))
    args = parser.parse_args()
    try:
        statements = tuple(clauses(POLICY.read_text(encoding="utf-8")))
    except (OSError, UnicodeError) as error:
        for family in args.families:
            print(f"{family}: 1 {POLICY}: {error.strerror if isinstance(error, OSError) else 'invalid UTF-8'}")
        return 1

    result = 0
    for family in args.families:
        code, details = check(family, statements)
        print(f"{family}: {code} {details}")
        result |= code
    return result


if __name__ == "__main__":
    raise SystemExit(main())
