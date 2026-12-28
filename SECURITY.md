# Security / 安全
本地档案和导出件未加密。不要把学生身份、密码或机密写入笔记。学生和教师共用本地界面，没有权限隔离。先备份再导入可信存档。导入文件限制 4 MB，常规结构与保留键检查不构成安全边界。应用使用内嵌脚本，CSP 禁止联网。请从可信来源获取完整包并核对校验值。

Saves and exports are plaintext. Treat imported files as trusted classroom material only. Teacher mode does not provide authentication or protect exam keys. Report issues privately to the project owner, including a redacted reproduction and version. Do not post personal records or exploit details in public issues. No public reporting address has been configured.

Use `python3 tools/scan.py --history` in a Git checkout. Pass final file names as additional arguments for ZIP, PDF and HTML checks. History coverage is limited to reachable objects, including earlier versions, on local refs. Plaintext pattern checks cannot guarantee the absence of sensitive information. Never attach unsanitised exports, scan results containing contacts or unverified third-party exhibits. If a credential is suspected, stop distribution, revoke the credential and investigate privately before rebuilding.
