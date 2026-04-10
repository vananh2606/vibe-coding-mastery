# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Mục đích

Đây là repository tài liệu cho khóa học **Vibe Coding Mastery** — khóa học 12 tuần bằng tiếng Việt về lập trình hỗ trợ bởi AI, từ nền tảng đến Agentic Engineering.

## Cấu trúc

- [docs/](docs/) — Toàn bộ nội dung khóa học
  - Các file PDF (`Phase0_` đến `Phase7_` và `TomTat_TongKet_KhoaHoc.pdf`) — nội dung bài giảng từng phase
  - [index.html](docs/index.html) — Ứng dụng chạy thẳng trên trình duyệt (React qua CDN, không cần build)
  - [vibe-coding-course.jsx](docs/vibe-coding-course.jsx) — Source React component cho giao diện tổng quan khóa học

## Các Phase

| Phase | Chủ đề | Thời gian |
| ----- | ------ | --------- |
| 0 | Nền tảng & tư duy Vibe Coding | Tuần 1 |
| 1 | Claude.ai & Prompt Engineering | Tuần 2–3 |
| 2 | Claude Code CLI & workflow cơ bản | Tuần 4–5 |
| 3 | Context Engineering | Tuần 6–7 |
| 4 | Claude Code nâng cao | Tuần 8–9 |
| 5 | MCP Integrations | Tuần 10 |
| 6 | Multi-Agent & Production | Tuần 11 |
| 7 | Capstone Project | Tuần 12 |

## Xem giao diện khóa học

Mở trực tiếp [docs/index.html](docs/index.html) trên trình duyệt — không cần server hay build. File này tải React 18 và Babel từ CDN và biên dịch JSX ngay trong trình duyệt.

## Chỉnh sửa nội dung

[vibe-coding-course.jsx](docs/vibe-coding-course.jsx) là source component. Nội dung của nó được nhúng lại trong khối `<script type="text/babel">` của [index.html](docs/index.html). Khi cập nhật nội dung khóa học, cần sửa cả hai file để giữ đồng bộ.

Object `courseData` ở đầu mỗi file chứa toàn bộ dữ liệu có cấu trúc (modules, lessons, objectives, projects). Component React chỉ render dữ liệu này — UI logic tách biệt hoàn toàn với nội dung.
