#!/usr/bin/env python3
"""Check the project's Markdown documentation for structural consistency."""

from __future__ import annotations

import re
import sys
import unicodedata
from pathlib import Path
from urllib.parse import unquote

REQUIRED_METADATA = (
    "状态：",
    "版本：",
    "基线日期：",
    "维护角色：",
)
DOCUMENT_STATUS_BY_NAME = {
    "PRD.md": {"草稿", "评审中", "已确认"},
    "documentation-guide.md": {"维护中"},
    "changelog.md": {"维护中"},
    "traceability.md": {"维护中"},
    "roadmap.md": {"评审中", "维护中"},
    "timeline.md": {"维护中"},
    "buglist.md": {"维护中"},
    "README.md": {"维护中"},
    "git-workflow.md": {"维护中"},
}
PHASE_STATUS = {"待做", "进行中", "阻塞", "待验收", "已验收"}
TASK_STATUS = {"待做", "进行中", "阻塞", "待验收", "已完成"}
AC_STATUS = {"待验收", "已验收"}
BUG_STATUS = {"Open", "Deferred", "Resolved", "Wontfix"}
ADR_STATUS = {"Proposed", "Accepted"}
ID_PATTERN = re.compile(r"\b(?:REQ|AC)-\d{3}\b")
TRACE_ROW_PATTERN = re.compile(r"^\|\s*`((?:REQ|AC)-\d{3})`\s*\|")
LINK_PATTERN = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
HEADING_PATTERN = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$")


def markdown_files(root: Path) -> list[Path]:
    files = list((root / "docs").rglob("*.md"))
    readme = root / "README.md"
    if readme.exists():
        files.append(readme)
    return sorted(files)


def check_metadata(path: Path, errors: list[str]) -> None:
    if "templates" in path.parts:
        return

    header_lines = path.read_text(encoding="utf-8").splitlines()[:8]
    for field in REQUIRED_METADATA:
        if not any(line.startswith(field) for line in header_lines):
            errors.append(f"{path}: missing metadata field {field}")

    status_line = next((line for line in header_lines if line.startswith("状态：")), None)
    if status_line is None:
        return

    status = status_line.removeprefix("状态：").strip()
    allowed = allowed_document_statuses(path)
    if allowed is None:
        errors.append(f"{path}: no document status enum is configured")
    elif status not in allowed:
        values = "、".join(sorted(allowed))
        errors.append(f"{path}: invalid document status {status!r}, expected one of {values}")


def allowed_document_statuses(path: Path) -> set[str] | None:
    if path.name in DOCUMENT_STATUS_BY_NAME:
        return DOCUMENT_STATUS_BY_NAME[path.name]
    if path.name.startswith("phase-"):
        return PHASE_STATUS
    if path.parent.name == "decisions":
        return ADR_STATUS
    return None


def anchor_slug(text: str) -> str:
    text = re.sub(r"[`*_~]", "", text).strip().lower()
    result: list[str] = []
    pending_space = False
    for char in text:
        category = unicodedata.category(char)
        if char.isspace():
            pending_space = bool(result)
            continue
        if category[0] in {"L", "N"} or char == "-":
            if pending_space and result and result[-1] != "-":
                result.append("-")
            result.append(char)
            pending_space = False
    return "".join(result)


def headings(path: Path) -> set[str]:
    values: set[str] = set()
    for line in path.read_text(encoding="utf-8").splitlines():
        match = HEADING_PATTERN.match(line)
        if match:
            values.add(anchor_slug(match.group(1)))
    return values


def check_links(path: Path, errors: list[str]) -> None:
    text = path.read_text(encoding="utf-8")
    for raw_target in LINK_PATTERN.findall(text):
        target = raw_target.strip()
        if target.startswith(("http://", "https://", "mailto:")):
            continue

        target = target.strip("<>")
        target_path, separator, fragment = target.partition("#")
        if target_path:
            candidate = (path.parent / unquote(target_path)).resolve()
            if not candidate.exists():
                errors.append(f"{path}: broken link target {raw_target}")
                continue
        else:
            candidate = path.resolve()

        if separator and candidate.suffix == ".md":
            if not fragment:
                continue
            if anchor_slug(unquote(fragment)) not in headings(candidate):
                errors.append(f"{path}: broken link anchor {raw_target}")


def traceability_ids(path: Path) -> set[str]:
    values: set[str] = set()
    for line in path.read_text(encoding="utf-8").splitlines():
        match = TRACE_ROW_PATTERN.match(line)
        if match:
            values.add(match.group(1))
    return values


def table_cells(line: str) -> list[str]:
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def check_phase_entries(path: Path, errors: list[str]) -> None:
    if not path.name.startswith("phase-"):
        return

    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("| `TASK-"):
            cells = table_cells(line)
            if not cells:
                continue
            status = cells[-1]
            if status not in TASK_STATUS:
                values = "、".join(sorted(TASK_STATUS))
                errors.append(f"{path}: invalid task status {status!r}, expected one of {values}")
        elif re.match(r"^-\s*状态：", line):
            status = line.split("：", 1)[1].strip()
            if status not in AC_STATUS:
                values = "、".join(sorted(AC_STATUS))
                errors.append(f"{path}: invalid acceptance status {status!r}, expected one of {values}")


def check_traceability(files: list[Path], errors: list[str]) -> None:
    traceability = next((path for path in files if path.name == "traceability.md"), None)
    if traceability is None:
        errors.append("docs/traceability.md: file is missing")
        return

    rows = [
        line
        for line in traceability.read_text(encoding="utf-8").splitlines()
        if TRACE_ROW_PATTERN.match(line)
    ]
    registered = traceability_ids(traceability)
    if len(registered) != len(rows):
        errors.append(f"{traceability}: duplicate REQ or AC row")

    for line in rows:
        match = TRACE_ROW_PATTERN.match(line)
        identifier = match.group(1) if match else ""
        if not identifier.startswith("AC-"):
            # REQ-NNN 行没有「当前状态」列，只有 AC-NNN 行需要校验验收状态。
            continue
        cells = table_cells(line)
        if len(cells) < 3:
            errors.append(f"{traceability}: malformed traceability row {line}")
            continue
        status = cells[2]
        if status not in AC_STATUS:
            values = "、".join(sorted(AC_STATUS))
            errors.append(f"{traceability}: invalid acceptance status {status!r}, expected one of {values}")

    for path in files:
        if "templates" in path.parts or path == traceability:
            continue
        for identifier in ID_PATTERN.findall(path.read_text(encoding="utf-8")):
            if identifier not in registered:
                errors.append(f"{path}: {identifier} is not registered in docs/traceability.md")


def check_phase_status_rows(path: Path, errors: list[str]) -> None:
    if path.name not in {"roadmap.md", "timeline.md"}:
        return

    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.startswith("| `PHASE-"):
            continue
        cells = table_cells(line)
        if len(cells) < 3:
            errors.append(f"{path}: malformed Phase status row {line}")
            continue
        status = cells[2]
        if status not in PHASE_STATUS:
            values = "、".join(sorted(PHASE_STATUS))
            errors.append(f"{path}: invalid Phase status {status!r}, expected one of {values}")


def check_bug_statuses(path: Path, errors: list[str]) -> None:
    if path.name != "buglist.md":
        return

    for line in path.read_text(encoding="utf-8").splitlines():
        cells = table_cells(line)
        if len(cells) != 2 or cells[0] != "状态":
            continue
        status = cells[1]
        if status in {"使用时机", "内容"}:
            continue
        if status not in BUG_STATUS:
            values = "、".join(sorted(BUG_STATUS))
            errors.append(f"{path}: invalid bug status {status!r}, expected one of {values}")


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    files = markdown_files(root)
    errors: list[str] = []

    if not files:
        errors.append("no Markdown documentation found")

    for path in files:
        check_metadata(path, errors)
        check_links(path, errors)
        check_phase_entries(path, errors)
        check_phase_status_rows(path, errors)
        check_bug_statuses(path, errors)

    check_traceability(files, errors)

    if errors:
        print("Documentation check failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Documentation check passed: {len(files)} Markdown files checked")
    return 0


if __name__ == "__main__":
    sys.exit(main())
