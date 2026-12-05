# SDDU 安装器 — 纯复制粘贴器（Windows / PowerShell 等价实现）
# 三分纪律（v6.1.0，ADR-029）：
#   .sddu/        本体      —— 删了重建（可再生的唯一权威）
#   .sddu-config/ 用户配置  —— 绝不触碰，仅缺失时初始化
#   workspace/    用户产物  —— 绝不触碰，仅缺失时初始化
# 用法: .\install.ps1 <目标项目目录>
param(
    [Parameter(Mandatory=$true, Position=0)]
    [string]$Target
)

$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent (Split-Path -Parent $ScriptDir)
$Template = Join-Path $RepoRoot "sddu-project-template"

New-Item -ItemType Directory -Force -Path $Target | Out-Null

# ── 冲突防护：目标已存在非 SDDU 的 workspace/（FR-004）──
$targetWorkspace = Join-Path $Target "workspace"
if (Test-Path $targetWorkspace) {
    $hasSdduMark = (Test-Path (Join-Path $targetWorkspace "specs-tree-root")) -or
                   (Test-Path (Join-Path $targetWorkspace "docs-tree-root")) -or
                   (Test-Path (Join-Path $targetWorkspace "ROADMAP.md"))
    $hasContent = (Get-ChildItem $targetWorkspace -Force | Measure-Object).Count -gt 0
    if ($hasContent -and -not $hasSdduMark) {
        Write-Error "[冲突] $targetWorkspace 已存在且非 SDDU 工作空间（未发现 specs-tree-root / docs-tree-root / ROADMAP.md 特征）。拒绝覆盖/合并。请先改名或迁移该目录后重试。"
        exit 1
    }
}

# ── 旧布局迁移（FR-003）：目标 .sddu/ 存在但非新布局（不含 sddu.md）──
$sdduDir = Join-Path $Target ".sddu"
$targetConfig = Join-Path $Target ".sddu-config"
$kernelFile = Join-Path $sdduDir "sddu.md"
if ((Test-Path $sdduDir) -and -not (Test-Path $kernelFile)) {
    $stamp = Get-Date -Format "yyyyMMddHHmmss"
    $backup = Join-Path $Target ".sddu-migration-backup-$stamp"
    Write-Host "[迁移] 检测到旧布局，整体备份到 $backup"
    Copy-Item -Recurse $sdduDir $backup -ErrorAction Stop

    New-Item -ItemType Directory -Force -Path $targetWorkspace | Out-Null
    $oldWorkspace = Join-Path $sdduDir "workspace"
    if (Test-Path $oldWorkspace) {
        # v6 布局：.sddu/workspace（用户产物）→ workspace/
        Copy-Item -Recurse -Force (Join-Path $oldWorkspace "*") $targetWorkspace
    } else {
        # pre-v6 布局：旧 .sddu/ 下全部内容视为用户产物迁入 workspace/
        Copy-Item -Recurse -Force (Join-Path $backup "*") $targetWorkspace
    }
    $movedConfig = Join-Path $targetWorkspace ".sddu-config"
    if ((Test-Path $movedConfig) -and -not (Test-Path $targetConfig)) {
        Move-Item $movedConfig $targetConfig
    }
    # 旧本体整体废弃（可再生物，备份目录已留底）
    Remove-Item -Recurse -Force $sdduDir
}

# ── 本体重建：删了重拷（用户对 .sddu/ 的改动属越界使用，不保留）──
if (Test-Path $sdduDir) { Remove-Item -Recurse -Force $sdduDir }
Copy-Item -Recurse (Join-Path $Template ".sddu") $sdduDir

# ── 入口索引：仅更新 skills/sddu 子树，不触碰用户其他 skills ──
$skillsDir = Join-Path $Target ".agents\skills"
New-Item -ItemType Directory -Force -Path $skillsDir | Out-Null
$skillSddu = Join-Path $skillsDir "sddu"
if (Test-Path $skillSddu) { Remove-Item -Recurse -Force $skillSddu }
Copy-Item -Recurse (Join-Path $Template ".agents\skills\sddu") $skillSddu

# ── 用户区：仅在缺失时初始化（既有内容绝不覆盖）──
if (-not (Test-Path $targetConfig)) {
    Copy-Item -Recurse (Join-Path $Template ".sddu-config") $targetConfig
}
if (-not (Test-Path $targetWorkspace)) {
    Copy-Item -Recurse (Join-Path $Template "workspace") $targetWorkspace
}

Write-Host "[完成] SDDU 已安装到 $Target"
Write-Host "  本体:      $(Join-Path $Target '.sddu\')          (可删可重建)"
Write-Host "  用户配置:  $(Join-Path $Target '.sddu-config\')   (绝不触碰)"
Write-Host "  工作空间:  $(Join-Path $Target 'workspace\')      (绝不触碰)"
Write-Host "  入口索引:  $(Join-Path $Target '.agents\skills\sddu\SKILL.md')"
